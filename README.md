# Mongoose BD — বেজি

An offline, bilingual (English / বাংলা) field guide to the three mongoose species of Bangladesh — the small Indian mongoose (বেজি / নকুল), the Indian grey mongoose (বড় বেজি) and the crab-eating mongoose (কাঁকড়াভুক বেজি) — with a clue-based identification helper, a sighting log and a quiz.

**Live site:** https://fahad3235.github.io/mongoose-bd/
**Repository:** https://github.com/fahad3235/mongoose-bd

Muse Project Factory Ω run #630 (2026-12-14, 11:00 slot).

## Problem

The beji is one of Bangladesh's most familiar wild mammals and one of its least understood: it eats the rats and snakes people fear, yet is often killed as a pest itself, and few people can tell the three species apart. Mongoose BD puts verified facts, an identification helper and a personal sighting log in one page that works fully offline.

## Features

1. **Guide** — 6 verified facts (3 species in Bangladesh, family Herpestidae, ~60-day gestation, 7/12-year lifespan, diurnal hunting, cobra-opponent reputation with honest limits) plus a safety note: watch from a distance, never handle; wash any wild-animal bite with soap under running water for at least 15 minutes and reach a hospital the same day.
2. **Species** — searchable cards for all 3 species: Bangla and scientific names (current *Urva* genus plus older *Herpestes* names), typical head-body / tail / weight ranges labelled as typical, look, habitat, diet, and status — global IUCN Least Concern for all three, with Banglapedia's older national notes (grey: vulnerable; crab-eating: endangered in Bangladesh) shown separately and labelled as older.
3. **ID Helper** — answer up to 4 clues (neck stripe, size, habitat, tail length) and get a scored best match across the three species.
4. **Sighting Log** — record species, place (required), date (no future dates) and count (1–50), stored locally.
5. **Quiz** — 8 bilingual questions with instant feedback and a persistent best score.
6. **Data** — validated JSON export/import and typed-DELETE erase.

English/বাংলা toggle is persisted, Bengali digits are used in বাংলা mode, layout is verified at 1280px and 390px, and the page makes **zero network requests**.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. State lives in `localStorage`.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/mongoose-bd.git
cd mongoose-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Development

Edit `index.html`, `css/style.css`, `js/app.js` directly and reload. Pure logic (identification scoring, sighting validation, search, quiz scoring, import parsing) is exported from `js/app.js` for Node tests.

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 30 unit checks
node tests/smoke.mjs      # 32 headless-Chrome checks @1280 + @390
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from the `main` branch root, or any static host. No build step.

## Limitations

- Identification is a clue-scoring field guess, not a certainty; similar species and poor views can mislead.
- Sizes are typical published ranges, not measurements of any individual animal.
- National status notes come from Banglapedia's older assessment and are labelled as such; global IUCN status is Least Concern for all three species.
- Sightings are stored only in your browser; export JSON to back them up.

## Sources

Checked 2026-12-14: Banglapedia, "Mongoose" (species list, Bangla names, sizes, diet, older national status); List of mammals of Bangladesh (IUCN global status); Handbook of the Mammals of the World small Indian mongoose account via Plazi TreatmentBank (size/weight).

## Status

PUBLISHED_AND_VERIFIED — see the factory ledger for the run record. MIT-style reuse: facts belong to their sources; code is free to learn from.
