// One-Line Language Roast — make.fun entry (v3).
// Writes one line to /output/entry.txt: a one-line roast of Python.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Python gives 256 a permanent identity, then makes 257 reapply for one every single time.";

// Why this line: the quirk is real CPython — small integers from -5
// to 256 are cached singletons, so 256 keeps one identity while a
// freshly created 257 is a new object that must be made again. The
// twist turns the cache boundary into bureaucracy: 257 reapplies.
// It punches the language itself, the punch sits in the last words,
// and 257 acts as the second character. One sentence, 88 characters.

// Pre-judge gate S18 (1 Des 2026, GLM-5.3-flash, 16 duels):
// 16W-0L, win rate 1.000, margin 3.19/duel, zero blowout losses.
// Full numbers in ANALISIS.md.

// Gate self-check: 1-160 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
