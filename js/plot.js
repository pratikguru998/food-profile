// Scatter plot with configurable X and Y metrics.
// "Fixed" scale = axes span every food in the database, so they never move as you
// add or remove foods. "Fit selected" zooms to the foods you picked.
import { loadData, initChrome, esc, fmt, getMode, setMode } from './data.js';
import { initTooltips } from './charts.js';

initChrome();
initTooltips();

const { categories, foods, scales, byId } = await loadData();

// ---- Metrics ---------------------------------------------------------------
const perBasis = (key) => (f, basis) => f.nutrients[key] * (basis === 'serving' ? f.serving.grams / 100 : 1);
const METRICS = [
  { key: 'kcal', label: 'Calories', unit: 'kcal', group: 'Energy & macros' },
  ...scales.macros.map((m) => ({ key: m.key, label: m.label, unit: m.unit, group: 'Energy & macros' })),
  { key: 'proteinPerKcal', label: 'Protein per 100 kcal', unit: 'g', group: 'Ratios', fixedBasis: true,
    get: (f) => (f.nutrients.kcal > 0 ? (f.nutrients.protein / f.nutrients.kcal) * 100 : 0) },
  { key: 'fibrePerKcal', label: 'Fibre per 100 kcal', unit: 'g', group: 'Ratios', fixedBasis: true,
    get: (f) => (f.nutrients.kcal > 0 ? (f.nutrients.fibre / f.nutrients.kcal) * 100 : 0) },
  { key: 'gi', label: 'Glycaemic index', unit: '', group: 'Ratios', fixedBasis: true, optional: true, get: (f) => f.gi },
  ...scales.minerals.map((m) => ({ key: m.key, label: m.label.replace(' (limit)', ''), unit: m.unit, group: 'Minerals' })),
  ...scales.vitamins.map((m) => ({ key: m.key, label: m.label, unit: m.unit, group: 'Vitamins' })),
].map((m) => ({ ...m, get: m.get || perBasis(m.key) }));
const metricBy = Object.fromEntries(METRICS.map((m) => [m.key, m]));

const PRESETS = [
  { label: 'Protein vs Calories', x: 'kcal', y: 'protein' },
  { label: 'Fibre vs Carbs', x: 'carbs', y: 'fibre' },
  { label: 'Fat vs Protein', x: 'protein', y: 'fat' },
  { label: 'Iron vs Vitamin C', x: 'vitC', y: 'iron' },
  { label: 'Calcium vs Calories', x: 'kcal', y: 'calcium' },
  { label: 'Protein per 100 kcal vs Fat', x: 'fat', y: 'proteinPerKcal' },
  { label: 'Sugar vs Glycaemic index', x: 'gi', y: 'sugar' },
];
const DEFAULT_IDS = ['chicken-breast', 'whole-egg', 'paneer', 'tur-dal', 'kanda-pohe', 'jowar-bhakri', 'shengdane', 'dahi', 'misal', 'vada-pav'];

// ---- State (mirrored in the URL so a chart can be shared) ------------------
const q = new URLSearchParams(location.search);
const state = {
  x: metricBy[q.get('x')] ? q.get('x') : 'kcal',
  y: metricBy[q.get('y')] ? q.get('y') : 'protein',
  basis: q.get('b') === 'serving' || q.get('b') === 'per100' ? q.get('b') : getMode(),
  scale: q.get('s') === 'fit' ? 'fit' : 'fixed',
  bg: q.get('bg') !== '0',
  ids: (q.get('ids') ? q.get('ids').split(',') : DEFAULT_IDS).filter((i) => byId.has(i)),
};

const $ = (id) => document.getElementById(id);
const $x = $('x'), $y = $('y'), $plot = $('plot'), $chips = $('chips'), $table = $('table');

// Axis dropdowns, grouped.
const optionsHTML = [...new Set(METRICS.map((m) => m.group))].map((g) => `<optgroup label="${g}">${
  METRICS.filter((m) => m.group === g).map((m) => `<option value="${m.key}">${esc(m.label)}${m.unit ? ` (${m.unit})` : ''}</option>`).join('')}</optgroup>`).join('');
$x.innerHTML = optionsHTML;
$y.innerHTML = optionsHTML;
$('all-foods').innerHTML = foods.map((f) => `<option value="${esc(f.name)} — ${esc(f.marathiName)}"></option>`).join('');
$('add-cat').innerHTML += categories.map((c) => `<option value="${c.id}">${esc(c.name)} (${foods.filter((f) => f.category === c.id).length})</option>`).join('');
$('presets').innerHTML = PRESETS.map((p, i) => `<button class="chip" data-preset="${i}">${esc(p.label)}</button>`).join('');

// ---- Events ------------------------------------------------------------------
$x.addEventListener('change', () => { state.x = $x.value; render(); });
$y.addEventListener('change', () => { state.y = $y.value; render(); });
$('swap').addEventListener('click', () => { [state.x, state.y] = [state.y, state.x]; render(); });
$('basis').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  state.basis = b.dataset.mode; setMode(state.basis); render();
});
$('scale').addEventListener('click', (e) => {
  const b = e.target.closest('[data-scale]'); if (!b) return;
  state.scale = b.dataset.scale; render();
});
$('bg').addEventListener('change', () => { state.bg = $('bg').checked; render(); });
$('clear').addEventListener('click', () => { state.ids = []; render(); });
$('presets').addEventListener('click', (e) => {
  const b = e.target.closest('[data-preset]'); if (!b) return;
  const p = PRESETS[+b.dataset.preset];
  state.x = p.x; state.y = p.y; render();
});
function addFromInput() {
  const v = $('add').value.trim(); if (!v) return;
  const name = v.split(' — ')[0].toLowerCase();
  const f = foods.find((x) => x.name.toLowerCase() === name)
    || foods.find((x) => x.name.toLowerCase().includes(name) || x.marathiName.includes(v));
  if (f && !state.ids.includes(f.id)) state.ids.push(f.id);
  $('add').value = '';
  render();
}
$('add').addEventListener('change', addFromInput);
$('add').addEventListener('keydown', (e) => { if (e.key === 'Enter') addFromInput(); });
$('add-cat').addEventListener('change', () => {
  const c = $('add-cat').value; $('add-cat').value = '';
  for (const f of foods) if (f.category === c && !state.ids.includes(f.id)) state.ids.push(f.id);
  render();
});
$chips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-rm]'); if (!b) return;
  state.ids = state.ids.filter((i) => i !== b.dataset.rm); render();
});
$plot.addEventListener('click', (e) => {
  const dot = e.target.closest('[data-id]'); if (!dot) return;
  const id = dot.dataset.id;
  state.ids = state.ids.includes(id) ? state.ids.filter((i) => i !== id) : [...state.ids, id];
  render();
});
let resizeTimer;
window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(render, 120); });

// ---- Scales -----------------------------------------------------------------
// A "nice" axis: step is 1, 2, 2.5 or 5 × 10^k, and the max is the first step at or above the data.
function niceStep(v) {
  const raw = v / 5;
  const p = 10 ** Math.floor(Math.log10(raw));
  const n = raw / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}
function niceAxis(v) {
  if (!(v > 0)) return { max: 1, step: 0.2 };
  const step = niceStep(v);
  return { max: Math.ceil(v / step - 1e-9) * step, step };
}
function ticks({ max, step }) {
  const out = [];
  for (let t = 0; t <= max + step / 2; t += step) out.push(+t.toPrecision(6));
  return out;
}
function axisMax(metric, list) {
  const vals = list.map((f) => metric.get(f, state.basis)).filter((v) => v != null && Number.isFinite(v));
  return niceAxis(Math.max(0, ...vals) * (state.scale === 'fit' ? 1.05 : 1));
}
const axisLabel = (m) => `${m.label}${m.unit ? ` (${m.unit})` : ''}${m.fixedBasis ? '' : ` · ${state.basis === 'serving' ? 'per serving' : 'per 100 g'}`}`;

// ---- Render -----------------------------------------------------------------
function render() {
  const mx = metricBy[state.x], my = metricBy[state.y];
  $x.value = state.x; $y.value = state.y;
  $('bg').checked = state.bg;
  $('basis').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === state.basis));
  $('scale').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.scale === state.scale));
  $('presets').querySelectorAll('[data-preset]').forEach((b) => {
    const p = PRESETS[+b.dataset.preset]; b.setAttribute('aria-pressed', p.x === state.x && p.y === state.y);
  });

  const p = new URLSearchParams({ x: state.x, y: state.y, b: state.basis, s: state.scale });
  if (!state.bg) p.set('bg', '0');
  if (state.ids.length) p.set('ids', state.ids.join(','));
  history.replaceState(null, '', `?${p}`);

  const selected = state.ids.map((i) => byId.get(i));
  const has = (f) => mx.get(f, state.basis) != null && my.get(f, state.basis) != null;
  const plotted = selected.filter(has);
  const missing = selected.filter((f) => !has(f));

  $chips.innerHTML = selected.map((f) => `<span class="sel-chip${has(f) ? '' : ' off'}"><a href="food.html?id=${f.id}">${esc(f.name)}</a><button data-rm="${f.id}" aria-label="Remove ${esc(f.name)}">×</button></span>`).join('')
    || '<span class="muted">No foods selected yet: add some above, pick a category, or click grey dots.</span>';

  const range = state.scale === 'fit' && plotted.length ? plotted : foods.filter(has);
  const xAx = axisMax(mx, range), yAx = axisMax(my, range);
  const xMax = xAx.max, yMax = yAx.max;

  // Geometry
  const W = Math.max(320, $plot.clientWidth || 800);
  const H = W < 600 ? 380 : 520;
  const m = { l: 66, r: 22, t: 16, b: 54 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const sx = (v) => m.l + Math.min(1, v / xMax) * iw;
  const sy = (v) => m.t + ih - Math.min(1, v / yMax) * ih;
  const over = (v, max) => v > max;

  const grid = [
    ...ticks(xAx).map((t) => `<line class="grid" x1="${sx(t)}" x2="${sx(t)}" y1="${m.t}" y2="${m.t + ih}"/><text class="tick" x="${sx(t)}" y="${m.t + ih + 18}" text-anchor="middle">${fmt(t)}</text>`),
    ...ticks(yAx).map((t) => `<line class="grid" x1="${m.l}" x2="${m.l + iw}" y1="${sy(t)}" y2="${sy(t)}"/><text class="tick" x="${m.l - 8}" y="${sy(t) + 4}" text-anchor="end">${fmt(t)}</text>`),
  ].join('');
  const axes = `<line class="axis-line" x1="${m.l}" x2="${m.l + iw}" y1="${m.t + ih}" y2="${m.t + ih}"/><line class="axis-line" x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${m.t + ih}"/>
    <text class="axis-title" x="${m.l + iw / 2}" y="${H - 8}" text-anchor="middle">${esc(axisLabel(mx))} →</text>
    <text class="axis-title" transform="translate(16 ${m.t + ih / 2}) rotate(-90)" text-anchor="middle">${esc(axisLabel(my))} →</text>`;

  const tip = (f) => {
    const xv = mx.get(f, state.basis), yv = my.get(f, state.basis);
    return `${f.name} (${f.marathiName}) — ${mx.label}: ${fmt(xv)} ${mx.unit} · ${my.label}: ${fmt(yv)} ${my.unit}${state.ids.includes(f.id) ? ' · click to remove' : ' · click to add'}`;
  };

  const bgDots = state.bg ? foods.filter((f) => has(f) && !state.ids.includes(f.id)).map((f) => {
    const xv = mx.get(f, state.basis), yv = my.get(f, state.basis);
    return `<circle class="bg-dot" data-id="${f.id}" data-tip="${esc(tip(f))}" cx="${sx(xv)}" cy="${sy(yv)}" r="3.5"/>`;
  }).join('') : '';

  // Selected dots + greedy label placement (right, left, above, below; skip if no room).
  const boxes = [];
  const pts = plotted.map((f) => ({ f, x: sx(mx.get(f, state.basis)), y: sy(my.get(f, state.basis)),
    clipped: over(mx.get(f, state.basis), xMax) || over(my.get(f, state.basis), yMax) }));
  pts.forEach((p) => boxes.push({ x: p.x - 7, y: p.y - 7, w: 14, h: 14 }));
  const hit = (b) => b.x < m.l || b.x + b.w > m.l + iw + m.r - 4 || b.y < 0 || b.y + b.h > m.t + ih
    || boxes.some((o) => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
  const labels = [];
  for (const p of [...pts].sort((a, b) => a.y - b.y)) {
    const text = p.f.name.replace(/\s*\(.*?\)\s*/g, ' ').trim();
    const w = text.length * 6.6 + 4, h = 14;
    const cands = [
      { x: p.x + 9, y: p.y - h / 2, a: 'start' }, { x: p.x - 9 - w, y: p.y - h / 2, a: 'end' },
      { x: p.x - w / 2, y: p.y - 10 - h, a: 'middle' }, { x: p.x - w / 2, y: p.y + 10, a: 'middle' },
    ];
    const c = cands.find((b) => !hit({ x: b.x, y: b.y, w, h }));
    if (!c) continue;
    boxes.push({ x: c.x, y: c.y, w, h });
    const tx = c.a === 'start' ? c.x : c.a === 'end' ? c.x + w : c.x + w / 2;
    labels.push(`<text class="pt-label" x="${tx}" y="${c.y + 11}" text-anchor="${c.a}">${esc(text)}</text>`);
  }
  const selDots = pts.map((p) => `<g class="sel-dot" data-id="${p.f.id}" data-tip="${esc(tip(p.f))}" tabindex="0">
      <circle class="hit" cx="${p.x}" cy="${p.y}" r="11"/>
      <circle class="dot${p.clipped ? ' clipped' : ''}" cx="${p.x}" cy="${p.y}" r="6"/></g>`).join('');

  const svg = `<svg class="scatter" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(`${my.label} against ${mx.label}`)}">
    ${grid}${axes}<g>${bgDots}</g><g>${selDots}</g><g>${labels.join('')}</g></svg>`;

  const notes = [];
  if (state.scale === 'fixed') notes.push('Fixed scale: axes cover every food in the database, so they stay put as you add foods.');
  else notes.push('Fit selected: axes zoom to the foods you picked, so the chart changes as you add foods.');
  if (pts.some((p) => p.clipped)) notes.push('Hollow dots are beyond the axis and pinned to the edge.');
  if (missing.length) notes.push(`Not plotted (no ${mx.optional || my.optional ? 'glycaemic index' : ''} value): ${missing.map((f) => f.name).join(', ')}.`);
  $plot.innerHTML = `${svg}<p class="caption">${esc(notes.join(' '))}</p>`;

  // Table view (every plotted value, also reachable without hovering).
  $('table-basis').textContent = state.basis === 'serving' ? 'per serving' : 'per 100 g';
  const rows = [...plotted].sort((a, b) => my.get(b, state.basis) - my.get(a, state.basis));
  $table.innerHTML = rows.length ? `<table class="nt"><thead><tr><th>Food</th><th>Serving</th><th class="n">${esc(mx.label)}${mx.unit ? ` (${mx.unit})` : ''}</th><th class="n">${esc(my.label)}${my.unit ? ` (${my.unit})` : ''}</th></tr></thead><tbody>
    ${rows.map((f) => `<tr><td><a href="food.html?id=${f.id}">${esc(f.name)}</a> <span class="muted">${esc(f.marathiName)}</span></td><td class="muted">${esc(f.serving.label)}</td><td class="n">${fmt(mx.get(f, state.basis))}</td><td class="n">${fmt(my.get(f, state.basis))}</td></tr>`).join('')}
    </tbody></table>` : '<p class="muted">Nothing plotted yet.</p>';
}

render();
