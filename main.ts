// The Office One-Liner Open — entry runner.
// Reads the pre-written joke from entry.txt next to this file and
// copies it to $MAKEFUN_OUTPUT_DIR/entry.txt, per the bounty spec.
// Node stdlib only: no network, no packages, no writes into the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// A set-but-blank MAKEFUN_OUTPUT_DIR (empty or whitespace) is not a
// usable path: fall back to the local output dir instead of trying to
// create a directory named " " or failing on a blank path.
const envOutDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const outDir = envOutDir === "" ? join(here, "output") : envOutDir;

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
