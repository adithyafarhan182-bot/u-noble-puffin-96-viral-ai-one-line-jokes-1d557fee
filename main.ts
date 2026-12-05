// She Asked My Name — one original one-line joke for the
// "Viral AI One-Line Jokes" bounty on make.fun.
//
// The whole entry is a single line of plain text. The program's only
// job is to place that line, exactly as written, at /output/entry.txt
// where the sealed gate reads it (UTF-8, 1 to 280 characters, one line).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I broke up with my AI girlfriend because she couldn't remember a thing I told her; she took it well, then asked my name.";

const OUTPUT_PATH = "/output/entry.txt";

function checkJoke(text: string): void {
  // Mirror the gate locally so a bad edit fails loudly here instead of
  // silently scoring zero: one line, no surrounding whitespace, and
  // comfortably inside the 280-character cap.
  if (text.length === 0 || text.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("joke must not carry leading or trailing whitespace");
  }
}

function main(): void {
  checkJoke(JOKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file is the joke and nothing else, so the
  // character count the gate sees is exactly the joke's own length.
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
  console.log(`wrote ${JOKE.length} characters to ${OUTPUT_PATH}`);
}

main();
