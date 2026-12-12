// Sanity checks for data/foods.json. Run: node scripts/validate.mjs
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { foods, categories } = JSON.parse(readFileSync(join(root, 'data', 'foods.json'), 'utf8'));
const scales = JSON.parse(readFileSync(join(root, 'data', 'scales.json'), 'utf8'));
const errors = [];
const warnings = [];
const keys = ['kcal', ...scales.macros.map((m) => m.key), ...scales.vitamins.map((m) => m.key), ...scales.minerals.map((m) => m.key)];
const ids = new Set();
const catIds = new Set(categories.map((c) => c.id));

for (const f of foods) {
  const where = `${f.id}`;
  if (ids.has(f.id)) errors.push(`${where}: duplicate id`);
  ids.add(f.id);
  for (const k of ['name', 'marathiName', 'category', 'subcategory']) if (!f[k]) errors.push(`${where}: missing ${k}`);
  if (!catIds.has(f.category)) errors.push(`${where}: unknown category ${f.category}`);
  if (!(f.serving?.grams > 0)) errors.push(`${where}: bad serving`);
  for (const k of keys) {
    const v = f.nutrients[k];
    if (typeof v !== 'number' || Number.isNaN(v) || v < 0) errors.push(`${where}: bad ${k}=${v}`);
  }
  const n = f.nutrients;
  if (n.protein + n.carbs + n.fat > 101) errors.push(`${where}: macros exceed 100 g per 100 g`);
  if (n.sugar > n.carbs + 0.5) warnings.push(`${where}: sugar > carbs`);
  if (n.kcal > 900) errors.push(`${where}: kcal above 900 per 100 g`);
  const est = 4 * n.protein + 4 * n.carbs + 9 * n.fat;
  if (n.kcal > 60 && Math.abs(est / n.kcal - 1) > 0.25) warnings.push(`${where}: kcal ${n.kcal} vs 4P+4C+9F ${Math.round(est)}`);
  const sv = valuesFor(f);
  if (sv.kcal > scales.modes.serving.kcalMax) warnings.push(`${where}: serving kcal ${Math.round(sv.kcal)} exceeds serving axis (clipped)`);
  if (!f.image) warnings.push(`${where}: no image (emoji fallback)`);
  else if (!existsSync(join(root, f.image.src))) errors.push(`${where}: image file missing ${f.image.src}`);
}

function valuesFor(f) {
  const k = f.serving.grams / 100;
  return Object.fromEntries(Object.entries(f.nutrients).map(([a, v]) => [a, v * k]));
}

console.log(`${foods.length} foods checked.`);
for (const c of categories) console.log(`  ${c.name.padEnd(16)} ${foods.filter((f) => f.category === c.id).length}`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ${warnings.join('\n  ')}`);
if (errors.length) { console.error(`\nErrors (${errors.length}):\n  ${errors.join('\n  ')}`); process.exit(1); }
console.log('\nNo errors.');
