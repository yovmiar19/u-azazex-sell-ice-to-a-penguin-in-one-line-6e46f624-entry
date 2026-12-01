// Sell Ice to a Penguin in One Line — entry writer.
// Deterministic: no network, no randomness, no clock.
// Writes the entry line to /output/entry.txt, exactly, with no trailing
// newline, byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Every guy here proposes with a pebble, Kevin. Hand her a 40-carat rock of crystal-clear ice — by the time it melts, she's already sitting on your egg.";

const OUTPUT_PATH = "/output/entry.txt";

// Guard: the entry must be a single line of 1-199 UTF-8 characters and
// must not be only whitespace. Fail loudly instead of writing an invalid
// entry. The spread counts Unicode code points, so the em-dash counts as
// one character, matching the judge's 199-character limit.
const charCount = [...ENTRY_LINE].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(
    `Entry line must be 1-199 characters, got ${charCount}.`,
  );
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("Entry line must not be only whitespace.");
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  throw new Error("Entry line must be a single line.");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
console.log(`Wrote ${charCount} characters to ${OUTPUT_PATH}`);
