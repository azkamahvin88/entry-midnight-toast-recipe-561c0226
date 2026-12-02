// Midnight Hot-Honey Peanut Butter Toast — entry for make.fun's
// "The Midnight Toast Recipe Contest" (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// Writes one toast recipe to /output/entry.txt (or $OUTPUT_PATH when set,
// so local runs can verify without touching /output). Node 22+, stdlib only,
// no network, no randomness, no wall-clock: fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Midnight Hot-Honey Peanut Butter Toast

1 slice thick white bread, 1 tbsp butter, 2 tbsp crunchy peanut butter, 1 tbsp honey, a pinch of chilli flakes.

1. Butter one side of the bread and fry it butter-side down in a dry pan for 2 minutes, until deep golden and crisp.
2. Flip it, then spread the peanut butter thick over the hot side so it melts into the crumb.
3. Drizzle with honey, scatter the chilli flakes, and eat it hot while the honey is still runny, standing over the sink.`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
// Gate: the scorer only accepts 1-600 UTF-8 chars, not only whitespace.
// Fail loudly here rather than shipping an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 600 || /^\s*$/.test(RECIPE)) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1-600 gate`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
