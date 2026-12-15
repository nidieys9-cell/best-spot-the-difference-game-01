# Build log — Lantern Row (best-spot-the-difference-game-20261215-0400)

Original spot-the-difference game, built from scratch in this session.
All art is canvas code in `game/index.html` (no images/fonts/network);
sound is WebAudio-synthesised. Three scenes, each drawn twice with the
right copy applying that level's change list:
Lantern Row at Dusk (7 diffs), Coral Cove (8), Pine Hollow (9) — 24 total.

## Iteration 1 (v1 build → screenshot review)
Built the full game (cover, play HUD with found/remaining/time/score,
hint, wrong-click penalty, level-clear reveal, trophy results), took
1280×720 headless-Chrome screenshots via `?shot=1..4`, and reviewed each.
Problems found:
- Results screen: total-score number overlapped the Play again button.
- Decorative lantern bunting crossed the play-screen header/chips.
- Lantern Row scene: a flat orange band between the stalls (empty vista);
  shoppers read as chess pawns; stall counters were plain brown slabs.
- Coral Cove: treasure-chest lid looked like a leaning plank; turtle
  flippers/head barely visible; distant reef was a hard zigzag; hint ring
  too faint to notice.
- test.mjs caught fence/logs markers 20px apart in Pine Hollow (ambiguous
  click) — fence moved right, missing picket now at x=539.

## Iteration 2 (v2 fixes → re-screenshot)
- Results spacing fixed; footer message set on the results preset.
- Bunting only on the cover, raised clear of the title.
- Added a clock tower + far rooftop layer closing the market vista,
  striped counter cloths, shoppers gained scarves/arms/shopping bags.
- Reef redrawn as soft humps with distant fish silhouettes; turtle got a
  neck, face and a front flipper over the shell rim; hint ring thickened
  with a HINT tag; chest lid redrawn flipped open behind the chest
  (final tweak after v2 review) so open-vs-shut reads instantly.
- Re-shot all four presets, reviewed again: no text overlap/overflow,
  markers/counter/hint all legible. Final JPEGs (q88, 116–177 KiB each,
  all ≤256 KiB) written to `screenshots/`.

## Verification
- `node test.mjs`: 243 checks, ALL TESTS PASSED (counts 7/8/9, coords in
  scene, unique ids, marker spacing, every diff id actually applied by
  the drawing code, no network references).
- Headless Chrome plain load: DOM dumps clean, no console/page errors.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` succeeds; two runs produce
  byte-identical output (`diff -r` clean) — deterministic hand-in.
- Not submitted; no GitHub repo created; no credentials touched.
