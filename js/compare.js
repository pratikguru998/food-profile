import { loadData, initChrome, imageHTML, esc, valuesFor, getMode, setMode, getCompare, setCompare } from './data.js';
import { kcalGauge, macroBars, energyDonut, dvBars, initTooltips } from './charts.js';

initChrome();
initTooltips();

const { foods, scales, byId } = await loadData();
const $cmp = document.getElementById('cmp');
const $add = document.getElementById('add');
const $basis = document.getElementById('basis');

// ?ids=a,b,c in the URL wins (shareable links), otherwise the saved list.
const urlIds = new URLSearchParams(location.search).get('ids');
if (urlIds) setCompare(urlIds.split(',').filter((i) => byId.has(i)));

document.getElementById('all-foods').innerHTML = foods
  .map((f) => `<option value="${esc(f.name)} — ${esc(f.marathiName)}"></option>`).join('');

function add(value) {
  const name = value.split(' — ')[0].trim().toLowerCase();
  const f = foods.find((x) => x.name.toLowerCase() === name)
    || foods.find((x) => x.name.toLowerCase().includes(name) || x.marathiName.includes(value.trim()));
  if (!f) return;
  const ids = getCompare().filter((i) => i !== f.id);
  ids.push(f.id);
  setCompare(ids.slice(-4));
  $add.value = '';
  render();
}
$add.addEventListener('change', () => add($add.value));
$add.addEventListener('keydown', (e) => { if (e.key === 'Enter') add($add.value); });
document.getElementById('clear').addEventListener('click', () => { setCompare([]); render(); });
$basis.addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  setMode(b.dataset.mode); render();
});

function render() {
  const mode = getMode();
  $basis.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  const list = getCompare().map((i) => byId.get(i)).filter(Boolean);
  history.replaceState(null, '', list.length ? `?ids=${list.map((f) => f.id).join(',')}` : location.pathname);
  if (!list.length) {
    $cmp.innerHTML = `<p class="empty">Nothing to compare yet. Add foods above, or tap <b>+</b> on any card on the <a href="./">home page</a>.<br><br>
      Try: <a href="compare.html?ids=kaju,dudhi">cashew vs bottle gourd</a> · <a href="compare.html?ids=jowar-bhakri,poli,bhaat">bhakri vs poli vs rice</a> · <a href="compare.html?ids=kanda-pohe,upma,sabudana-khichdi,misal">breakfasts</a></p>`;
    return;
  }
  const cols = list.map((f) => ({ f, v: valuesFor(f, mode) }));
  const row = (title, fn) => `<div class="cmp-row-title">${title}</div>${cols.map(({ f, v }) => `<div class="cmp-col"><div class="panel">${fn(f, v)}</div></div>`).join('')}`;
  $cmp.innerHTML = `<div class="cmp-grid" style="--cols:${list.length}">
    ${cols.map(({ f }) => `<div class="cmp-col"><div class="cmp-head">${imageHTML(f)}
      <h3><a href="food.html?id=${f.id}">${esc(f.name)}</a><br><small class="muted">${esc(f.marathiName)} · ${mode === 'serving' ? esc(f.serving.label) : '100 g'}</small></h3>
      <button class="x" data-rm="${f.id}" aria-label="Remove ${esc(f.name)}">×</button></div></div>`).join('')}
    ${row(`Calories · ${scales.modes[mode].label}`, (f, v) => kcalGauge(f, v, scales, mode))}
    ${row(`Macronutrients · ${scales.modes[mode].label}`, (f, v) => macroBars(v, scales, mode))}
    ${row('Where the calories come from', (f) => energyDonut(f))}
    ${row('Vitamins · % of daily need', (f, v) => dvBars(v, scales.vitamins, scales, mode, 'vit'))}
    ${row('Minerals · % of daily need', (f, v) => dvBars(v, scales.minerals, scales, mode))}
  </div>`;
  $cmp.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
    setCompare(getCompare().filter((i) => i !== b.dataset.rm)); render();
  }));
}

render();
