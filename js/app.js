import { loadData, initChrome, imageHTML, esc, fmt, getCompare, toggleCompare, TAG_LABELS } from './data.js';
import { miniProfile, initTooltips } from './charts.js';

initChrome();
initTooltips();

const { categories, foods, scales } = await loadData();
const params = new URLSearchParams(location.search);
const state = {
  cat: params.get('cat') || 'all',
  q: params.get('q') || '',
  sort: params.get('sort') || 'default',
  tags: new Set((params.get('tags') || '').split(',').filter(Boolean)),
};

const $q = document.getElementById('q');
const $sort = document.getElementById('sort');
const $tabs = document.getElementById('tabs');
const $chips = document.getElementById('chips');
const $list = document.getElementById('list');
$q.setAttribute('aria-label', 'Search foods');
$q.value = state.q;
$sort.value = state.sort;

const counts = Object.fromEntries(categories.map((c) => [c.id, foods.filter((f) => f.category === c.id).length]));
$tabs.innerHTML = [{ id: 'all', name: 'All', marathi: 'सर्व' }, ...categories]
  .map((c) => `<button class="tab" role="tab" data-cat="${c.id}">${esc(c.name)} <small>${c.id === 'all' ? foods.length : counts[c.id]}</small></button>`).join('');
$chips.innerHTML = Object.entries(TAG_LABELS).map(([k, v]) => `<button class="chip" data-tag="${k}">${v}</button>`).join('');

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');

function matches(f) {
  if (state.cat !== 'all' && f.category !== state.cat) return false;
  for (const t of state.tags) if (!f.tags.includes(t)) return false;
  if (state.q) {
    const q = norm(state.q.trim());
    const hay = norm(`${f.name} ${f.marathiName} ${f.id.replace(/-/g, ' ')} ${f.subcategory}`);
    if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

function sorted(list) {
  const s = state.sort;
  const by = (k, dir = -1) => (a, b) => dir * (a.nutrients[k] - b.nutrients[k]);
  if (s === 'kcal-asc') return [...list].sort(by('kcal', 1));
  if (s === 'kcal-desc') return [...list].sort(by('kcal'));
  if (s === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (['protein', 'fibre', 'iron', 'calcium', 'vitC'].includes(s)) return [...list].sort(by(s));
  if (s in RANK) return [...list].sort((a, b) => RANK[s].value(b) - RANK[s].value(a) || b.nutrients.protein - a.nutrients.protein);
  return list;
}

// Derived rankings, shown on each card while active.
const RANK = {
  'protein-kcal': {
    // Foods giving under 5 g protein per serving rank after real protein sources.
    value: (f) => {
      const perKcal = f.nutrients.kcal > 0 ? (f.nutrients.protein / f.nutrients.kcal) * 100 : 0;
      return (f.nutrients.protein * f.serving.grams) / 100 >= 5 ? perKcal : perKcal - 1000;
    },
    label: (f) => `${fmt(f.nutrients.kcal > 0 ? (f.nutrients.protein / f.nutrients.kcal) * 100 : 0)} g protein per 100 kcal`,
  },
  'protein-serving': {
    value: (f) => (f.nutrients.protein * f.serving.grams) / 100,
    label: (f, v) => `${fmt(v)} g protein in ${f.serving.label}`,
  },
};

function card(f) {
  const inCmp = getCompare().includes(f.id);
  const n = f.nutrients;
  return `<a class="card" href="food.html?id=${f.id}">
    ${imageHTML(f, 'card-img')}
    <button class="cmp" data-cmp="${f.id}" aria-pressed="${inCmp}" title="Add to compare" aria-label="Add ${esc(f.name)} to compare">${inCmp ? '✓' : '+'}</button>
    <div class="card-body">
      <div class="card-title">${esc(f.name)}<small>${esc(f.marathiName)}</small></div>
      ${miniProfile(f, scales)}
      <div class="card-stats"><span><b>${fmt(n.kcal)}</b> kcal</span><span>P ${fmt(n.protein)} g</span><span>Fib ${fmt(n.fibre)} g</span></div>
      ${RANK[state.sort] ? `<div class="rank-note">${esc(RANK[state.sort].label(f, RANK[state.sort].value(f)))}</div>` : ''}
    </div>
  </a>`;
}

function render() {
  $tabs.querySelectorAll('.tab').forEach((b) => b.setAttribute('aria-selected', b.dataset.cat === state.cat));
  $chips.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', state.tags.has(b.dataset.tag)));
  const list = foods.filter(matches);
  if (!list.length) { $list.innerHTML = '<p class="empty">No foods match. Try another search or remove a filter.</p>'; return; }
  const grouped = state.sort === 'default';
  if (grouped) {
    $list.innerHTML = categories.map((c) => {
      const items = list.filter((f) => f.category === c.id);
      if (!items.length) return '';
      const subs = [...new Set(items.map((f) => f.subcategory))];
      return `<section><div class="section-title"><h2>${esc(c.name)}</h2><span>${esc(c.marathi)} · ${items.length}</span></div>
        ${subs.map((s) => `<h3 class="muted" style="font-size:.9rem;font-weight:600;margin:14px 0 8px">${esc(s)}</h3>
          <div class="grid">${items.filter((f) => f.subcategory === s).map(card).join('')}</div>`).join('')}</section>`;
    }).join('');
  } else {
    $list.innerHTML = `<div class="section-title"><h2>${list.length} foods</h2><span>${esc($sort.selectedOptions[0].text)}${RANK[state.sort] ? '' : ' · values per 100 g'}</span></div>
      <div class="grid">${sorted(list).map(card).join('')}</div>`;
  }
}

function syncUrl() {
  const p = new URLSearchParams();
  if (state.cat !== 'all') p.set('cat', state.cat);
  if (state.q) p.set('q', state.q);
  if (state.sort !== 'default') p.set('sort', state.sort);
  if (state.tags.size) p.set('tags', [...state.tags].join(','));
  history.replaceState(null, '', `${location.pathname}${p.toString() ? `?${p}` : ''}`);
}

$tabs.addEventListener('click', (e) => {
  const b = e.target.closest('.tab'); if (!b) return;
  state.cat = b.dataset.cat; syncUrl(); render();
});
$chips.addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  const t = b.dataset.tag;
  state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t);
  syncUrl(); render();
});
$q.addEventListener('input', () => { state.q = $q.value; syncUrl(); render(); });
$sort.addEventListener('change', () => { state.sort = $sort.value; syncUrl(); render(); });
$list.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cmp]'); if (!b) return;
  e.preventDefault();
  const on = toggleCompare(b.dataset.cmp);
  b.setAttribute('aria-pressed', on); b.textContent = on ? '✓' : '+';
});

render();
