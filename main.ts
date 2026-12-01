// programmer-joke-20261201 — entry for make.fun's "The One-Liner Room:
// Funniest Programmer Joke" (u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802).
//
// The program writes one line of programmer comedy, capped at 140
// characters, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// It validates the line first, so a bad line fails loudly here instead
// of scoring 0 in the sealed gate.
//
// The joke: code that works on the first try is the most suspicious
// thing a programmer ever sees — the twist lands on the last few words,
// exactly where a one-liner's punchline belongs.
//
// The line is written with no trailing newline: the sealed gate counts
// every character of /output/entry.txt against the 140 cap, so the file
// must hold exactly the joke and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of programmer comedy (90 characters, well under the 140 cap).
const LINE =
  "My code worked on the first try, so I spent the rest of the day figuring out what I broke.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_PATH = "entry.txt";

/** Check the line is a single non-blank line of 1-140 characters. */
function validateLine(line: string): string {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("line must be non-blank text");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  return line;
}

/** Validate the line and write it to <outDir>/entry.txt. */
function writeEntry(line: string, outDir: string): string {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, OUTPUT_PATH);
  writeFileSync(path, line, "utf8");
  return path;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const written = writeEntry(LINE, outDir);
console.log(`Wrote ${LINE.length}-character one-liner to ${written}`);
