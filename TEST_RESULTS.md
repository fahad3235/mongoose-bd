# Test results — Mongoose BD (run #630, 2026-12-14)

Real runs on this machine, 2026-12-14 ~11:05 Asia/Dhaka.

## Unit tests — `node tests/run-tests.js`

30/30 passed. Covers: 3 species with unique ids and complete bilingual fields, weight ordering (small < grey < crab), sane size ranges, 6 bilingual facts, 8 bilingual quiz questions, identification scoring for all three species plus empty-clue null, sighting validation (place required, future date, count 1–50, species whitelist), search (empty/Urva/crab/বাংলা/no-match), quiz scoring, import parsing (valid/bad JSON/wrong app/bad entry), Bengali digits.

## Headless-Chrome smoke — `node tests/smoke.mjs`

32/32 passed (16 checks × 1280px and 390px): title, 6 tabs, 6 fact cards, safety note, no horizontal overflow, 3 species cards, search crab=1, ID helper picks crab-eating from neck stripe, empty-place sighting rejected, sighting added, 24 quiz options, quiz score 1/8 after correct answer, বাংলা toggle, Bengali digits ১/৮, 0 page errors, 0 network requests.
