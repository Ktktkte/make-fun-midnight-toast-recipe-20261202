import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Midnight Honey-Chilli Toast — one slice, four pantry ingredients.
const RECIPE = `Midnight Honey-Chilli Toast

One thick slice of sourdough. You need: 1 tbsp salted butter, 1 tbsp runny honey, a pinch of chilli flakes, a pinch of flaky sea salt.

1. Toast the sourdough until deeply golden and crisp at the edges.
2. Butter it generously while hot, so it melts into every crumb.
3. Drizzle over the honey, scatter the chilli flakes, then finish with flaky salt. Eat at once, while the butter is still glossy and the honey runs warm.`;

// The recipe lives in this file, so no entry file is read from disk; the
// script's own directory is resolved properly (never process.cwd()) and
// used for diagnostics, while the only write goes to $MAKEFUN_OUTPUT_DIR.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");

if (!RECIPE.trim()) {
  throw new Error("recipe text is empty or whitespace-only");
}
if (RECIPE.length > 600) {
  throw new Error(`recipe text is ${RECIPE.length} chars, over the 600-char limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, RECIPE, "utf8");
console.log(`Wrote ${entryPath} (${RECIPE.length} chars) from ${SCRIPT_DIR}`);
