// Fetch one freely licensed photo per food from Wikimedia Commons.
// Writes images/<id>.jpg, data/images.json (credit metadata) and images/CREDITS.md.
//   node scripts/fetch-images.mjs            # only foods without an image yet
//   node scripts/fetch-images.mjs --force id1 id2   # re-fetch specific ids
//   node scripts/fetch-images.mjs --pick id "File:Exact name.jpg"   # use a specific Commons file
// Then re-run: node scripts/build-data.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { WIKI } from './wiki-titles.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const metaPath = join(root, 'data', 'images.json');
const meta = existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, 'utf8')) : {};
const { foods } = JSON.parse(readFileSync(join(root, 'data', 'foods.json'), 'utf8'));
mkdirSync(join(root, 'images'), { recursive: true });

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'FoodProfileStaticSite/1.0 (educational nutrition site; image fetch script)';
const OK_LICENSE = /^(cc0|cc by|cc-by|cc by-sa|cc-by-sa|public domain|pd)/i;
const BAD_TITLE = /(logo|map|diagram|icon|drawing|illustration|svg|chart|stamp|coat of arms|\.pdf|\.tif|botanical|herbarium|köhler|kohler|label|packet|seed bank)/i;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', origin: '*', ...params })}`;
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (res.ok) return res.json();
      await sleep((res.status === 429 ? 5000 : 1500) * (i + 1));
    } catch { await sleep(1500 * (i + 1)); }
  }
  throw new Error(`API failed: ${url}`);
}

const imageInfoParams = { prop: 'imageinfo', iiprop: 'url|extmetadata|mime|size', iiurlwidth: '640' };

function pickFrom(pages) {
  const list = Object.values(pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  for (const p of list) {
    const ii = p.imageinfo?.[0];
    if (!ii || !/image\/(jpeg|png|webp)/.test(ii.mime)) continue;
    if (BAD_TITLE.test(p.title)) continue;
    if (ii.width < 400 || ii.height < 300) continue;
    const lic = strip(ii.extmetadata?.LicenseShortName?.value);
    if (!OK_LICENSE.test(lic)) continue;
    return { title: p.title, ii, lic };
  }
  return null;
}

async function fromWikipedia(title) {
  const url = `https://en.wikipedia.org/w/api.php?${new URLSearchParams({ format: 'json', origin: '*', action: 'query', titles: title, redirects: '1', prop: 'pageimages', piprop: 'name', pilicense: 'free' })}`;
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) return null;
  const d = await res.json();
  const name = Object.values(d.query?.pages || {})[0]?.pageimage;
  if (!name || /\.(svg|gif|tif)$/i.test(name)) return null;
  try {
    const hit = await byTitle(`File:${name}`);
    return OK_LICENSE.test(hit.lic) ? hit : null;
  } catch { return null; }
}

async function find(food) {
  if (WIKI[food.id]) {
    const hit = await fromWikipedia(WIKI[food.id]);
    if (hit) return hit;
  }
  const queries = [food.search, food.name.replace(/\(.*?\)/g, '').trim()];
  for (const q of queries) {
    const d = await api({ action: 'query', generator: 'search', gsrsearch: `${q} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '12', ...imageInfoParams });
    const hit = pickFrom(d.query?.pages);
    if (hit) return hit;
    await sleep(300);
  }
  return null;
}

async function byTitle(title) {
  const d = await api({ action: 'query', titles: title, ...imageInfoParams });
  const p = Object.values(d.query.pages)[0];
  const ii = p.imageinfo?.[0];
  if (!ii) throw new Error(`No such file ${title}`);
  return { title: p.title, ii, lic: strip(ii.extmetadata?.LicenseShortName?.value) };
}

async function save(food, hit) {
  const res = await fetch(hit.ii.thumburl || hit.ii.url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const ext = /png/.test(hit.ii.mime) ? 'png' : /webp/.test(hit.ii.mime) ? 'webp' : 'jpg';
  const file = `${food.id}.${ext}`;
  writeFileSync(join(root, 'images', file), buf);
  meta[food.id] = {
    file,
    title: hit.title,
    credit: strip(hit.ii.extmetadata?.Artist?.value) || 'Unknown author',
    license: hit.lic,
    page: hit.ii.descriptionurl,
  };
}

function writeCredits() {
  writeFileSync(metaPath, JSON.stringify(meta, null, 1));
  const lines = ['# Image credits', '', 'All photos are from Wikimedia Commons under the licences listed. Thumbnails resized by Commons.', '',
    '| Food | Photo | Author | Licence |', '|---|---|---|---|'];
  const names = Object.fromEntries(foods.map((f) => [f.id, f.name]));
  for (const [id, m] of Object.entries(meta).sort()) {
    lines.push(`| ${names[id] || id} | [${m.title.replace(/\|/g, '/')}](${m.page}) | ${m.credit.replace(/\|/g, '/')} | ${m.license} |`);
  }
  writeFileSync(join(root, 'images', 'CREDITS.md'), `${lines.join('\n')}\n`);
}

const args = process.argv.slice(2);
if (args[0] === '--pick') {
  const food = foods.find((f) => f.id === args[1]);
  await save(food, await byTitle(args[2]));
  writeCredits();
  console.log(`picked ${args[2]} for ${args[1]}`);
  process.exit(0);
}
const force = args[0] === '--force' ? new Set(args.slice(1)) : null;
const todo = foods.filter((f) => (force ? force.has(f.id) : !meta[f.id]));
console.log(`fetching ${todo.length} images…`);
const missing = [];
for (const food of todo) {
  try {
    const hit = await find(food);
    if (!hit) { missing.push(food.id); console.log(`  ✗ ${food.id}`); continue; }
    await save(food, hit);
    writeCredits();
    console.log(`  ✓ ${food.id.padEnd(18)} ${hit.title}`);
  } catch (e) {
    missing.push(food.id); console.log(`  ✗ ${food.id}: ${e.message}`);
  }
  await sleep(400);
}
writeCredits();
console.log(`done. missing: ${missing.join(', ') || 'none'}`);
