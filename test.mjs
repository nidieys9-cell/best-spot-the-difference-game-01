// Local logic test: validates the level/difference data baked into
// game/index.html. Run with `node test.mjs` — exits non-zero on any failure.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const html = readFileSync(join(here, 'game', 'index.html'), 'utf8');

let failures = 0;
const check = (ok, msg) => {
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + msg);
  if (!ok) failures++;
};

// Extract the LEVELS literal between the markers and evaluate it as data.
const start = html.indexOf('//LEVELS-START');
const end = html.indexOf('//LEVELS-END');
check(start !== -1 && end > start, 'LEVELS data block is present in game/index.html');
const block = html.slice(start, end);
const literal = block.slice(block.indexOf('['), block.lastIndexOf(']') + 1);
const LEVELS = Function('"use strict"; return (' + literal + ');')();

const SW = 604, SH = 520; // scene space, must match the game
check(Array.isArray(LEVELS) && LEVELS.length === 3, 'exactly 3 levels');
const expectedCounts = [7, 8, 9];
let total = 0;
LEVELS.forEach((lv, i) => {
  check(typeof lv.name === 'string' && lv.name.length > 0, `level ${i + 1} has a name (${lv.name})`);
  check(lv.diffs.length === expectedCounts[i],
        `level ${i + 1} (${lv.name}) has ${expectedCounts[i]} differences (got ${lv.diffs.length})`);
  total += lv.diffs.length;
  const ids = new Set();
  for (const d of lv.diffs) {
    check(!ids.has(d.id), `level ${i + 1} diff id "${d.id}" is unique`);
    ids.add(d.id);
    check(d.x >= 0 && d.x <= SW && d.y >= 0 && d.y <= SH,
          `level ${i + 1} diff "${d.id}" centre (${d.x},${d.y}) is inside the ${SW}x${SH} scene`);
    check(d.r >= 20 && d.r <= 60, `level ${i + 1} diff "${d.id}" radius ${d.r} is in a clickable range`);
    check(d.x - d.r >= -20 && d.x + d.r <= SW + 20 && d.y - d.r >= -20 && d.y + d.r <= SH + 20,
          `level ${i + 1} diff "${d.id}" marker ring stays on the picture`);
    check(typeof d.label === 'string' && d.label.length > 8,
          `level ${i + 1} diff "${d.id}" has a reveal label`);
    // The drawing code must actually branch on this id, otherwise the two
    // pictures would be identical at that spot.
    check(html.includes(`ch.has('${d.id}')`),
          `scene ${i + 1} drawing code applies the "${d.id}" change`);
  }
  // No two differences may overlap so much that one click is ambiguous.
  for (let a = 0; a < lv.diffs.length; a++) {
    for (let b = a + 1; b < lv.diffs.length; b++) {
      const A = lv.diffs[a], B = lv.diffs[b];
      const dist = Math.hypot(A.x - B.x, A.y - B.y);
      check(dist > (A.r + B.r) * 0.62,
            `level ${i + 1} diffs "${A.id}"/"${B.id}" are far enough apart (${Math.round(dist)}px)`);
    }
  }
});
check(total === 24, `24 differences in total (got ${total})`);
check(expectedCounts[0] < expectedCounts[1] && expectedCounts[1] < expectedCounts[2],
      'difficulty ramps up level by level');

// Static/offline guarantees: no external resources of any kind.
check(!/https?:\/\//.test(html), 'game makes no network references (no http/https URLs)');
check(!/<img|<link|@import|url\(/.test(html), 'game loads no images, stylesheets or fonts');
check(html.includes('?shot=') || html.includes("get('shot')"), 'screenshot presets are wired up');

console.log(failures === 0 ? '\nALL TESTS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
