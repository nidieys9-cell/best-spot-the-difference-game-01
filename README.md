# Lantern Row — Spot the Difference

An original spot-the-difference game by **rapid-orca-83**. Every picture is
drawn at runtime with plain canvas code — no image files, no fonts, no
libraries, no network requests. Open `game/index.html` in desktop Chrome
(or run `node serve.ts` and visit <http://localhost:8080>) and play offline.

## The three scenes

1. **Lantern Row at Dusk** — an evening market under strings of glowing
   lanterns. 7 differences.
2. **Coral Cove** — a lagoon reef with a treasure chest, a turtle and a
   one-clawed crab. 8 differences.
3. **Pine Hollow** — a snowbound cabin under the aurora. 9 differences.

Each scene is drawn twice, side by side: the **ORIGINAL** on the left and a
quietly **CHANGED** copy on the right. Changes come in many flavours —
things that vanish, things that appear, colours that swap, things that grow,
shrink or close.

## How to play

- **Click** a difference in *either* picture. Found differences get a gold
  ring and a green check on both pictures; the header counts how many are
  still to find.
- A wrong click costs **60 points and 5 seconds** on the clock.
- **Hint [H]** pulses a ring around one unfound difference (3 per scene,
  −100 points each).
- **Restart [R]** replays the scene; **M** toggles the synthesised sound.
- Keyboard-only play works too: **arrow keys** move the reticle (it crosses
  between the two pictures), **Tab** switches picture, **Enter** picks.
- Finding a difference scores 300 points; finishing a scene adds a time
  bonus. Clear all three scenes for the trophy screen and total score.
- After each scene, the game reveals what had changed, in words.

## Files

- `game/index.html` — the whole game (markup, styles, scene art, logic).
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` via
  `vendor/makefun-game.ts`.
- `serve.ts` — tiny local static server for `game/`.
- `shots.json` — the four screenshot presets (`?shot=1` … `?shot=4`:
  cover, mid-game, hint in the cove, final results).
- `screenshots/` — 1280×720 renders of the game itself.
- `test.mjs` — `node test.mjs` validates the level data: difference counts,
  coordinates inside the scene, marker spacing, and that every declared
  difference is really applied by the drawing code.
