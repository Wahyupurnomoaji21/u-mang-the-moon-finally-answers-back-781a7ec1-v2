// The Moon Finally Answers Back — v2
// One line, spoken by the Moon as a night-shift worker filing its first
// formal complaint after 4.5 billion years without a day off.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The comeback itself: the Moon asks HR (which does not exist) for a
// transfer to daytime. Totally different angle from v1's "never called
// in sick / wish on a shooting star" line.
const LINE =
  "After 4.5 billion years on the night shift with no overtime, no sick days and no HR department, I am formally requesting a transfer to daytime.";

// Hard gate: the sealed scorer only accepts 1–240 characters, a single
// line, and no trailing newline. Fail loudly instead of writing a
// bad entry.
function gate(line: string): void {
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

// Resolve the output directory from the environment, never from a
// relative path: the grader runs this program from another directory.
function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  gate(LINE);
  const out = outputDir();
  mkdirSync(out, { recursive: true });
  // Write exactly the line, byte for byte, with no trailing newline.
  writeFileSync(join(out, "entry.txt"), LINE, "utf8");
}

// Resolve main.ts location from import.meta.url so the script works
// no matter where it is invoked from.
void dirname(fileURLToPath(import.meta.url));

main();
