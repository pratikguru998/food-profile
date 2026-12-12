// Builds data/foods.json from data/src/*.mjs.
// - Raw foods are copied as-is (per 100 g).
// - Recipe nutrients are computed: Σ(ingredient per-100g × grams/100) ÷ yield × 100.
// Run: node scripts/build-data.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { COLUMNS, vegetables, fruits, seedsNuts, grains, dairyStaples, nonVeg } from '../data/src/raw.mjs';
import { extras, recipes } from '../data/src/recipes.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imagesMetaPath = join(root, 'data', 'images.json');
const imagesMeta = existsSync(imagesMetaPath) ? JSON.parse(readFileSync(imagesMetaPath, 'utf8')) : {};

const round = (v) => (v >= 100 ? Math.round(v) : v >= 10 ? Math.round(v * 10) / 10 : Math.round(v * 100) / 100);
const toObj = (arr) => Object.fromEntries(COLUMNS.map((k, i) => [k, arr[i]]));

const CATEGORIES = [
  { id: 'vegetables', name: 'Vegetables', marathi: 'भाज्या', rows: vegetables },
  { id: 'fruits', name: 'Fruits', marathi: 'फळे', rows: fruits },
  { id: 'seeds-nuts', name: 'Seeds & Nuts', marathi: 'बिया व सुका मेवा', rows: seedsNuts },
  { id: 'grains-pulses', name: 'Grains & Pulses', marathi: 'धान्य व कडधान्य', rows: grains },
  { id: 'dairy-staples', name: 'Dairy & Staples', marathi: 'दूध व मसाले', rows: dairyStaples },
  { id: 'non-veg', name: 'Meat, Fish & Eggs', marathi: 'मांसाहार व अंडी', rows: nonVeg },
];

const byId = new Map();
const foods = [];
const errors = [];

function autoTags(n, flags, servingG) {
  const t = [];
  const nonVeg = flags.includes('n');
  t.push(nonVeg ? 'non-veg' : 'vegetarian');
  if (!nonVeg && !flags.includes('d')) t.push('vegan');
  if (!nonVeg && flags.includes('u')) t.push('upvas');
  if (!nonVeg && !flags.includes('r')) t.push('jain');
  // High protein: a protein-dense food (≥10 g per 100 g with ≥18% of calories from protein),
  // or a dish whose normal serving gives ≥10 g of protein.
  const proteinShare = n.kcal > 0 ? (n.protein * 4) / n.kcal : 0;
  if ((n.protein >= 10 && proteinShare >= 0.18) || (n.protein * servingG) / 100 >= 10) t.push('high-protein');
  if (n.fibre >= 6) t.push('high-fibre');
  if (n.kcal <= 50) t.push('low-calorie');
  return t;
}

function addRaw(row, category, hidden = false) {
  const [id, name, marathiName, subcategory, servingLabel, servingG, flags, n, gi, search] = row;
  if (n.length !== COLUMNS.length) errors.push(`${id}: expected ${COLUMNS.length} values, got ${n.length}`);
  if (byId.has(id)) errors.push(`duplicate id ${id}`);
  const nutrients = toObj(n);
  const item = {
    id, name, marathiName, category, subcategory,
    serving: { label: servingLabel, grams: servingG },
    nutrients, gi, flags, tags: autoTags(nutrients, flags, servingG),
    source: 'IFCT 2017 / USDA FDC (approx.)',
    search, hidden,
  };
  byId.set(id, item);
  if (!hidden) foods.push(item);
}

for (const c of CATEGORIES) for (const r of c.rows) addRaw(r, c.id);
for (const r of extras) addRaw(r, 'extras', true);

for (const [id, name, marathiName, subcategory, servingLabel, servingG, yieldG, ingredients, description, search] of recipes) {
  if (byId.has(id)) errors.push(`duplicate id ${id}`);
  const sum = Object.fromEntries(COLUMNS.map((k) => [k, 0]));
  let flags = 'u';
  let rawWeight = 0;
  for (const [ing, g] of ingredients) {
    const src = byId.get(ing);
    if (!src) { errors.push(`${id}: unknown ingredient ${ing}`); continue; }
    rawWeight += g;
    for (const k of COLUMNS) sum[k] += (src.nutrients[k] * g) / 100;
    if (!src.flags.includes('u')) flags = flags.replace('u', '');
    if (src.flags.includes('d') && !flags.includes('d')) flags += 'd';
    if (src.flags.includes('r') && !flags.includes('r')) flags += 'r';
    if (src.flags.includes('n') && !flags.includes('n')) flags += 'n';
  }
  const nutrients = Object.fromEntries(COLUMNS.map((k) => [k, round((sum[k] / yieldG) * 100)]));
  const item = {
    id, name, marathiName, category: 'recipes', subcategory,
    serving: { label: servingLabel, grams: servingG },
    nutrients, gi: null, flags, tags: autoTags(nutrients, flags, servingG),
    source: 'Computed from ingredients (IFCT 2017 / USDA FDC)',
    description,
    batch: { yieldG, rawWeightG: Math.round(rawWeight) },
    ingredients: ingredients.map(([ing, g]) => ({ id: ing, name: byId.get(ing)?.name ?? ing, grams: g, linkable: !byId.get(ing)?.hidden })),
    search, hidden: false,
  };
  byId.set(id, item);
  foods.push(item);
}

// Attach image metadata (written by scripts/fetch-images.mjs)
for (const f of foods) {
  const m = imagesMeta[f.id];
  f.image = m ? { src: `images/${m.file}`, credit: m.credit, license: m.license, page: m.page } : null;
  delete f.flags; delete f.hidden;
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

const categories = [
  ...CATEGORIES.map(({ id, name, marathi }) => ({ id, name, marathi })),
  { id: 'recipes', name: 'Recipes', marathi: 'पाककृती' },
];
writeFileSync(join(root, 'data', 'foods.json'), JSON.stringify({ generated: new Date().toISOString().slice(0, 10), categories, foods }, null, 1));
console.log(`foods.json: ${foods.length} items (${foods.filter((f) => f.category === 'recipes').length} recipes)`);
