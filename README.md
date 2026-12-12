# Maharashtrian Food Profile · पोषण माहिती

A static website showing the calories, macronutrients, vitamins and minerals of foods eaten in Maharashtra: vegetables, fruits, seeds & nuts, grains & pulses, dairy & staples, meat, fish & eggs, and around 40 traditional recipes (poha, misal, puran poli, thalipeeth, modak and more).

**Every chart uses a fixed scale**, so any two foods can be compared directly:

| Graphic | Fixed scale |
|---|---|
| Calorie gauge | 0–900 kcal per 100 g (0–800 kcal per serving) |
| Macronutrient bars (protein, carbs, fat, fibre, sugar) | 0–100 g per 100 g (0–80 g per serving) |
| Vitamin & mineral bars | 0–100% of adult daily need (› marks values above 100%) |
| Calorie split donut | % of calories from protein / carbs / fat |
| Card mini-bar | composition of 100 g + kcal on 0–900 |

Each scale is defined once in [`data/scales.json`](data/scales.json). No chart ever sets its axis from the food's own values.

## Pages

- `index.html`: browse by category, search in English or Marathi, filter (vegan, upvas, Jain-friendly, high protein…), sort by calories or nutrients.
- `food.html?id=kanda-pohe`: full profile with photo, all charts, a per-100 g or per-serving toggle, ingredients for recipes, and a table of every value.
- `compare.html?ids=kaju,dudhi`: up to 4 foods side by side on identical axes.
- `plot.html`: scatter chart. Pick any nutrient (or protein/fibre per 100 kcal, glycaemic index) for the X and Y axes, add foods by name or whole category, or click grey dots. Axes are fixed across all foods by default, or can fit the selection. The URL saves the chart, so it can be shared.

## Data

- **Raw foods** are in `data/src/raw.mjs`, per 100 g of edible portion, using values from the Indian Food Composition Tables (IFCT 2017, NIN) where available and USDA FoodData Central for gaps.
- **Recipes** are in `data/src/recipes.mjs` as ingredient grams plus the cooked batch weight. `scripts/build-data.mjs` calculates their nutrients from the raw foods, so recipe numbers stay consistent with ingredient numbers.
- **% daily need** uses rounded ICMR-NIN 2020 adult RDAs (see `data/scales.json`).

> These are approximate reference values for comparison, not lab measurements or medical advice. Real values vary by variety, season and cooking method.

## Add or edit a food

1. Add a row to `data/src/raw.mjs` (the column order is documented at the top of the file), or add a recipe to `data/src/recipes.mjs`.
2. Run:
   ```bash
   node scripts/build-data.mjs
   node scripts/fetch-images.mjs          # downloads photos for new items from Wikimedia Commons
   node scripts/build-data.mjs            # attaches the image credits
   node scripts/validate.mjs
   ```
3. If a photo is wrong, choose a specific Commons file:
   `node scripts/fetch-images.mjs --pick <id> "File:Some photo.jpg"`, then rebuild.

Photo credits are in [`images/CREDITS.md`](images/CREDITS.md).

## Run locally

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000. A local server is needed because the pages load JSON with `fetch`.

## Publish on GitHub Pages

1. Create an empty repository on github.com, for example `food-profile`, with no README.
2. Push this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/food-profile.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` rebuilds the data, validates it, and deploys on every push to `main`. The site appears at `https://<your-username>.github.io/food-profile/`.

No framework or build step is needed. It is plain HTML, CSS and JavaScript modules.
