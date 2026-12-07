// Viral AI One-Line Jokes
// Writes a single original one-line joke to /output/entry.txt.
// The joke is a fixed string: the entry is the joke itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told my AI I was lonely, so it scheduled a meeting with itself, marked me optional, and sent me the minutes.";

// The bounty demands exactly one line of 1-280 characters. Validate the
// joke structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace.
function validateJoke(joke) {
  if (joke.length < 1 || joke.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${joke.length}`);
  }
  if (/[\r\n]/.test(joke)) {
    throw new Error("joke must be a single line, no line breaks allowed");
  }
  if (joke !== joke.trim()) {
    throw new Error("joke must not start or end with whitespace");
  }
}

validateJoke(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
