import { loadData, initChrome, imageHTML, esc, fmt, valuesFor, getMode, setMode, getCompare, toggleCompare, TAG_LABELS } from './data.js';
import { kcalGauge, macroBars, energyDonut, dvBars, badges, initTooltips } from './charts.js';

initChrome();
initTooltips();

const { categories, scales, byId, foods } = await loadData();
const $root = document.getElementById('profile');
const id = new URLSearchParams(location.search).get('id');
const food = byId.get(id);

if (!food) {
  $root.innerHTML = `<p class="empty">Food not found. <a href="./">Back to all foods</a></p>`;
} else {
  document.title = `${food.name} (${food.marathiName}) — calories & nutrition`;
  render(getMode());
}

function table(vals, mode) {
  const rows = [['Energy', vals.kcal, 'kcal'], ...scales.macros.map((m) => [m.label, vals[m.key], m.unit]),
    ...[...scales.minerals, ...scales.vitamins].map((m) => [m.label, vals[m.key], m.unit, (vals[m.key] / m.dv) * 100])];
  return `<details class="table-view"><summary>Show all values as a table</summary>
    <table class="nt"><thead><tr><th>Nutrient</th><th class="n">${scales.modes[mode].label}</th><th class="n">% daily</th></tr></thead><tbody>
    ${rows.map(([l, v, u, p]) => `<tr><td>${l}</td><td class="n">${fmt(v)} ${u}</td><td class="n">${p === undefined ? '' : `${Math.round(p)}%`}</td></tr>`).join('')}
    </tbody></table></details>`;
}

function render(mode) {
  const f = food;
  const vals = valuesFor(f, mode);
  const cat = categories.find((c) => c.id === f.category);
  const inCmp = getCompare().includes(f.id);
  const credit = f.image
    ? `<p class="credit">Photo: <a href="${f.image.page}" target="_blank" rel="noopener">${esc(f.image.credit)}</a>, ${esc(f.image.license)}, via Wikimedia Commons</p>` : '';
  const ingredients = f.ingredients ? `
    <section class="panel">
      <h2>Ingredients <small>for a ${fmt(f.batch.yieldG)} g batch (cooked)</small></h2>
      <table class="ing">${f.ingredients.map((i) => `<tr><td>${i.linkable ? `<a href="food.html?id=${i.id}">${esc(i.name)}</a>` : esc(i.name)}</td><td>${fmt(i.grams)} g</td></tr>`).join('')}</table>
      <p class="caption">Raw ingredients total ${fmt(f.batch.rawWeightG)} g; water absorbed or lost in cooking makes the batch ${fmt(f.batch.yieldG)} g. Nutrients are calculated from these amounts.</p>
    </section>` : '';

  $root.innerHTML = `
  <div class="crumbs"><a href="./">All foods</a> › <a href="./?cat=${f.category}">${esc(cat.name)}</a> › ${esc(f.subcategory)}</div>
  <div class="profile-top">
    <div>${imageHTML(f, 'profile-img')}${credit}</div>
    <div class="profile-head">
      <h1>${esc(f.name)}</h1>
      <div class="mr">${esc(f.marathiName)}</div>
      ${f.description ? `<p class="desc">${esc(f.description)}</p>` : ''}
      <div class="meta">
        <span class="pill">Serving: ${esc(f.serving.label)}</span>
        ${f.gi ? `<span class="pill" title="Glycaemic index (approx.)">GI ≈ ${f.gi}</span>` : ''}
        ${f.tags.map((t) => `<span class="pill tag">${TAG_LABELS[t] || t}</span>`).join('')}
      </div>
      <div class="toolbar" style="padding:8px 0">
        <div class="seg-toggle" role="group" aria-label="Show values">
          <button data-mode="per100" aria-pressed="${mode === 'per100'}">Per 100 g</button>
          <button data-mode="serving" aria-pressed="${mode === 'serving'}">Per serving (${fmt(f.serving.grams)} g)</button>
        </div>
        <button class="btn" id="cmp-btn" aria-pressed="${inCmp}">${inCmp ? '✓ In compare' : '+ Add to compare'}</button>
        <a class="btn" href="plot.html?x=kcal&y=protein&ids=${[f.id, ...foods.filter((o) => o.subcategory === f.subcategory && o.id !== f.id).slice(0, 11).map((o) => o.id)].join(',')}">Plot vs ${esc(f.subcategory.toLowerCase())}</a>
      </div>
      <section class="panel" style="margin-top:6px">
        <h2>Calories <small>${scales.modes[mode].label}</small></h2>
        ${kcalGauge(f, vals, scales, mode)}
      </section>
    </div>
  </div>
  <div class="panels">
    <section class="panel"><h2>Macronutrients <small>${scales.modes[mode].label}</small></h2>${macroBars(vals, scales, mode)}</section>
    <section class="panel"><h2>Where the calories come from</h2>${energyDonut(f)}</section>
    <section class="panel"><h2>Vitamins <small>% of daily need</small></h2>${dvBars(vals, scales.vitamins, scales, mode, 'vit')}</section>
    <section class="panel"><h2>Minerals <small>% of daily need</small></h2>${dvBars(vals, scales.minerals, scales, mode)}</section>
    <section class="panel wide"><h2>Highlights <small>per serving</small></h2>${badges(f, scales)}</section>
    ${ingredients}
    <section class="panel ${f.ingredients ? '' : 'wide'}"><h2>All values</h2>${table(vals, mode)}<p class="caption">Source: ${esc(f.source)}</p></section>
  </div>`;

  $root.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { setMode(b.dataset.mode); render(b.dataset.mode); }));
  $root.querySelector('#cmp-btn').addEventListener('click', () => { toggleCompare(f.id); render(mode); });
}
