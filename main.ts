// drama-houseplant-01 — make.fun entry for
// "Drama Queen Houseplant"
// (u-adzinsyariif-drama-queen-houseplant-8e43dba3).
//
// Writes one first-person line in the drama-queen houseplant's voice to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line: the plant was watered yesterday and is already wilting —
// not from thirst, but because a tragedy this big deserves an audience.
// A drama queen performs; the laugh lands on the wilting being a
// deliberate show for an audience, not a symptom.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I got watered yesterday and I'm already wilting — not from thirst, but because a tragedy this big deserves an audience.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
