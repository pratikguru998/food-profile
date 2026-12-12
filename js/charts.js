// Chart builders. Every axis max comes from data/scales.json — never from the food —
// so any two charts of the same kind are directly comparable.
import { fmt, esc } from './data.js';

const pct = (v, max) => Math.max(0, Math.min(100, (v / max) * 100));

function bandFor(kcal100, scales) {
  return scales.kcalBands.find((b) => kcal100 <= b.upTo);
}

// 1. Calorie gauge — horizontal track on a fixed 0..kcalMax axis.
export function kcalGauge(food, vals, scales, mode) {
  const m = scales.modes[mode];
  const v = vals.kcal;
  const band = bandFor(food.nutrients.kcal, scales);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(m.kcalMax * t));
  const share = Math.round((v / scales.reference.kcal) * 100);
  return `
  <div class="gauge" data-tip="${esc(`${fmt(v)} kcal ${m.label}`)}">
    <div class="gauge-head">
      <span class="hero-num">${fmt(v)}</span><span class="hero-unit">kcal</span>
      <span class="band band-${band.label.toLowerCase().replace(' ', '-')}">${band.label} energy density</span>
    </div>
    <div class="track" role="img" aria-label="${fmt(v)} kcal on a 0 to ${m.kcalMax} kcal scale">
      <div class="fill kcal-fill" style="width:${pct(v, m.kcalMax)}%"></div>
    </div>
    <div class="axis">${ticks.map((t) => `<span style="left:${pct(t, m.kcalMax)}%">${t}</span>`).join('')}</div>
    <p class="caption">${m.label} · scale fixed at 0–${m.kcalMax} kcal for every food · ${share}% of a 2,000 kcal day</p>
  </div>`;
}

// 2. Macro bars — one shared fixed gram axis.
export function macroBars(vals, scales, mode) {
  const m = scales.modes[mode];
  const rows = scales.macros.map((mac) => {
    const v = vals[mac.key];
    const over = v > m.macroMax;
    return `
    <div class="bar-row" data-tip="${esc(`${mac.label}: ${fmt(v)} g ${m.label}`)}" tabindex="0">
      <span class="bar-label"><i class="key key-${mac.key}"></i>${mac.label}</span>
      <span class="bar-track"><span class="bar mac-${mac.key}" style="width:${pct(v, m.macroMax)}%"></span>${over ? '<span class="over">›</span>' : ''}</span>
      <span class="bar-value">${fmt(v)} g</span>
    </div>`;
  }).join('');
  return `<div class="bars">${rows}${axisRow(m.macroTicks, m.macroMax, 'g')}</div>
    <p class="caption">${m.label} · axis fixed at 0–${m.macroMax} g for every food</p>`;
}

function axisRow(ticks, max, unit) {
  return `<div class="bar-row axis-row" aria-hidden="true"><span></span>
    <span class="axis">${ticks.map((t) => `<span style="left:${pct(t, max)}%">${t}${unit === '%' ? '%' : ''}</span>`).join('')}</span><span></span></div>`;
}

// 3. Energy split donut — % of calories from protein / carbs / fat (scale-free by nature).
export function energyDonut(food) {
  const n = food.nutrients;
  const parts = [
    { key: 'protein', label: 'Protein', kcal: n.protein * 4 },
    { key: 'carbs', label: 'Carbs', kcal: n.carbs * 4 },
    { key: 'fat', label: 'Fat', kcal: n.fat * 9 },
  ];
  const total = parts.reduce((s, p) => s + p.kcal, 0);
  if (total <= 0) return '<p class="muted">No energy from macronutrients.</p>';
  const r = 52, c = 2 * Math.PI * r, gap = total > 0 ? 2 : 0;
  let offset = 0;
  const segs = parts.map((p) => {
    const share = p.kcal / total;
    const len = Math.max(0, share * c - (share > 0.002 ? gap : 0));
    const s = `<circle class="seg mac-${p.key}" r="${r}" cx="70" cy="70" fill="none" stroke-width="22"
      stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 70 70)"
      data-tip="${esc(`${p.label}: ${Math.round(share * 100)}% of calories`)}"><title>${p.label} ${Math.round(share * 100)}%</title></circle>`;
    offset += share * c;
    return s;
  }).join('');
  const legend = parts.map((p) => `<li><i class="key key-${p.key}"></i><b>${Math.round((p.kcal / total) * 100)}%</b> ${p.label}</li>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 140 140" class="donut" role="img" aria-label="Calorie split">${segs}
      <text x="70" y="66" text-anchor="middle" class="donut-k">kcal</text>
      <text x="70" y="84" text-anchor="middle" class="donut-s">split</text></svg>
    <ul class="legend">${legend}</ul></div>
    <p class="caption">Share of calories from protein, carbs and fat · same for any portion size</p>`;
}

// 4. %DV bars on a fixed 0–100% axis; values above 100% are clipped with a marker.
export function dvBars(vals, list, scales, mode, kind = 'min') {
  const m = scales.modes[mode];
  const rows = list.map((it) => {
    const v = vals[it.key];
    const p = (v / it.dv) * 100;
    const over = p > scales.dvMax;
    return `
    <div class="bar-row" data-tip="${esc(`${it.label}: ${fmt(v)} ${it.unit} = ${Math.round(p)}% of ${it.limit ? 'daily limit' : 'daily need'} (${it.dv} ${it.unit})`)}" tabindex="0">
      <span class="bar-label">${it.label}</span>
      <span class="bar-track"><span class="bar ${it.limit ? 'dv-limit' : kind === 'vit' ? 'dv-vit' : 'dv'}" style="width:${pct(p, scales.dvMax)}%"></span>${over ? '<span class="over" title="above 100%">›</span>' : ''}</span>
      <span class="bar-value"><b>${Math.round(p)}%</b> <small>${fmt(v)} ${it.unit}</small></span>
    </div>`;
  }).join('');
  return `<div class="bars">${rows}${axisRow(scales.dvTicks, scales.dvMax, '%')}</div>
    <p class="caption">% of adult daily need ${m.label} · axis fixed at 0–100% · › = above 100%</p>`;
}

// 5. Badges from fixed thresholds (always judged per serving — that is what you eat).
export function badges(food, scales) {
  const sv = food.serving.grams / 100;
  const out = [];
  const { high, source } = scales.badgeThresholds;
  for (const it of [...scales.vitamins, ...scales.minerals]) {
    if (it.limit) continue;
    const p = ((food.nutrients[it.key] * sv) / it.dv) * 100;
    if (p >= high) out.push({ t: `High ${it.label.replace(/ \(.*\)/, '')}`, cls: 'hi', p });
    else if (p >= source) out.push({ t: `Source of ${it.label.replace(/ \(.*\)/, '')}`, cls: 'src', p });
  }
  out.sort((a, b) => b.p - a.p);
  const sodium = ((food.nutrients.sodium * sv) / 2000) * 100;
  const warn = [];
  if (sodium >= 20) warn.push(`⚠ High sodium (${Math.round(sodium)}% of limit per serving)`);
  if (food.nutrients.sugar * sv >= 12.5) warn.push(`⚠ High sugar (${fmt(food.nutrients.sugar * sv)} g per serving)`);
  return `<div class="badges">${out.slice(0, 8).map((b) => `<span class="badge ${b.cls}">${b.cls === 'hi' ? '★' : '•'} ${esc(b.t)}</span>`).join('')}
    ${warn.map((w) => `<span class="badge warn">${esc(w)}</span>`).join('')}
    ${!out.length && !warn.length ? '<span class="muted">No vitamin or mineral reaches 10% of daily need in one serving.</span>' : ''}</div>
    <p class="caption">Judged per serving: ★ ≥ ${high}% of daily need, • ≥ ${source}%</p>`;
}

// Mini card graphic: composition of 100 g (fixed 100 g width) + kcal bar on 0–900.
export function miniProfile(food, scales) {
  const n = food.nutrients;
  const other = Math.max(0, 100 - n.protein - n.carbs - n.fat);
  const seg = (k, v) => (v > 0 ? `<span class="mac-${k}" style="width:${v}%"></span>` : '');
  return `<div class="mini" aria-hidden="true">
    <div class="mini-stack" data-tip="${esc(`In 100 g: protein ${fmt(n.protein)} g · carbs ${fmt(n.carbs)} g · fat ${fmt(n.fat)} g · water & other ${fmt(other)} g`)}">
      ${seg('protein', n.protein)}${seg('carbs', n.carbs)}${seg('fat', n.fat)}<span class="mac-other" style="width:${other}%"></span>
    </div>
    <div class="mini-kcal"><span style="width:${pct(n.kcal, scales.modes.per100.kcalMax)}%"></span></div>
  </div>`;
}

// One shared tooltip for every element with data-tip.
export function initTooltips() {
  if (document.getElementById('tip')) return;
  const tip = document.createElement('div');
  tip.id = 'tip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  const show = (el, x, y) => {
    tip.textContent = el.dataset.tip;
    tip.style.opacity = 1;
    const w = tip.offsetWidth;
    tip.style.left = `${Math.min(window.innerWidth - w - 8, Math.max(8, x + 12))}px`;
    tip.style.top = `${y + 16}px`;
  };
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest?.('[data-tip]');
    if (el) show(el, e.clientX, e.clientY); else tip.style.opacity = 0;
  });
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest?.('[data-tip]');
    if (el) { const r = el.getBoundingClientRect(); show(el, r.left, r.bottom - 8); }
  });
  document.addEventListener('focusout', () => { tip.style.opacity = 0; });
  window.addEventListener('scroll', () => { tip.style.opacity = 0; }, { passive: true });
}
