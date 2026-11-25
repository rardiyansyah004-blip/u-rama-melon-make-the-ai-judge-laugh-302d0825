// Make the AI Judge Laugh — entry program (sharpened).
// One office joke, one line, under 200 characters: the standup where
// everyone reports the same status and calls it work.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-200 chars, single line, UTF-8 text.
// makefun anchor 23f0415ef6040f0387cfdf6d6bd25fa8b27639a2 round 34272666

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE =
  "Our standup is fifteen minutes of six people taking turns saying 'blocked' like it's a personality trait.";

function main(): void {
  const text = ONE_LINE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
