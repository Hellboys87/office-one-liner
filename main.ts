// The Office One-Liner Open — entry runner.
// Reads the pre-written joke from entry.txt next to this file and
// copies it to $MAKEFUN_OUTPUT_DIR/entry.txt, per the bounty spec.
// Node stdlib only: no network, no packages, no writes into the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

const text = readFileSync(join(here, "entry.txt"), "utf8");

if (text.trim().length === 0) {
  throw new Error("entry.txt is empty or only whitespace");
}
if (text.length > 280) {
  throw new Error(`entry.txt is ${text.length} chars, over the 280 limit`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Read back what we wrote: the gate is byte-exact, so fail loudly
// here rather than shipping a truncated or mangled file.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("verification failed: output differs from entry.txt");
}
