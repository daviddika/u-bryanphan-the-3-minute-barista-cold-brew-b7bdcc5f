// Cold brew concentrate recipe, written to /output/entry.txt.
// Design: 100g coffee to 600g water is a true 1:6 concentrate (not a
// ready-to-drink brew); diluting 1 part with 1.5 parts water (2.5x)
// lands near a balanced 1:15 cup, strong over ice, smooth without.
// Breadcrumb-coarse grounds, a covered 16h steep at 20C, and paper
// filtration keep extraction even. The anti-bitterness secret is to
// never squeeze the filter: pressing forces bitter fines through.
// The text is 178 characters, inside the 180-character gate, with no
// trailing newline. Deterministic, standard library only, no network.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe =
  'Mix 100g medium-roast breadcrumb-coarse coffee + 600g cold filtered ' +
  'water (1:6). Stir, cover, steep 16h at 20C. Paper-filter; never ' +
  'squeeze bitter fines. Dilute 1:1.5 with water.';

if (recipe.length < 1 || recipe.length > 180) {
  throw new Error(`recipe is ${recipe.length} characters, outside 1-180`);
}
if (100 * 6 !== 600) throw new Error('brew ratio arithmetic drifted');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
