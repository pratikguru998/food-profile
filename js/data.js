// Shared data loading and helpers.
let cache;
export async function loadData() {
  if (cache) return cache;
  const [foodsRes, scalesRes] = await Promise.all([fetch('data/foods.json'), fetch('data/scales.json')]);
  const { categories, foods } = await foodsRes.json();
  const scales = await scalesRes.json();
  const byId = new Map(foods.map((f) => [f.id, f]));
  cache = { categories, foods, scales, byId };
  return cache;
}

// Values for the chosen basis: 'per100' or 'serving'.
export function valuesFor(food, mode) {
  const factor = mode === 'serving' ? food.serving.grams / 100 : 1;
  return Object.fromEntries(Object.entries(food.nutrients).map(([k, v]) => [k, v * factor]));
}

export function fmt(v) {
  if (v === 0) return '0';
  if (v >= 100) return Math.round(v).toLocaleString('en-IN');
  if (v >= 10) return (Math.round(v * 10) / 10).toString();
  if (v >= 1) return (Math.round(v * 10) / 10).toString();
  return (Math.round(v * 100) / 100).toString();
}

export function getMode() {
  return localStorage.getItem('basis') === 'serving' ? 'serving' : 'per100';
}
export function setMode(m) {
  localStorage.setItem('basis', m);
}

const CMP_KEY = 'compare';
export function getCompare() {
  try { return JSON.parse(localStorage.getItem(CMP_KEY)) || []; } catch { return []; }
}
export function setCompare(ids) {
  localStorage.setItem(CMP_KEY, JSON.stringify(ids.slice(0, 4)));
  document.dispatchEvent(new CustomEvent('compare-change'));
}
export function toggleCompare(id) {
  const ids = getCompare();
  const i = ids.indexOf(id);
  if (i >= 0) ids.splice(i, 1);
  else { if (ids.length >= 4) ids.shift(); ids.push(id); }
  setCompare(ids);
  return ids.includes(id);
}

export const CATEGORY_EMOJI = {
  vegetables: '🥬', fruits: '🥭', 'seeds-nuts': '🥜', 'grains-pulses': '🌾', 'dairy-staples': '🥛', 'non-veg': '🍗', recipes: '🍛',
};

export function imageHTML(food, cls = '') {
  if (food.image) {
    return `<img class="${cls}" src="${food.image.src}" alt="${esc(food.name)}" loading="lazy">`;
  }
  return `<div class="${cls} img-fallback" role="img" aria-label="${esc(food.name)}">${CATEGORY_EMOJI[food.category] || '🍽️'}</div>`;
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export const TAG_LABELS = {
  vegetarian: 'Vegetarian', 'non-veg': 'Non-veg', vegan: 'Vegan', upvas: 'Upvas', jain: 'Jain-friendly', 'high-protein': 'High protein', 'high-fibre': 'High fibre', 'low-calorie': 'Low calorie',
};

// Shared header: theme toggle + compare count.
export function initChrome() {
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.dataset.theme = saved;
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme
      || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
  const update = () => {
    const n = getCompare().length;
    document.querySelectorAll('[data-compare-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
  };
  document.addEventListener('compare-change', update);
  update();
}
