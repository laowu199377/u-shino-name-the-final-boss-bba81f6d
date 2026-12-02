// Name the Final Boss — entry program.
//
// Writes one name to $MAKEFUN_OUTPUT_DIR/entry.txt: the name of a video
// game's final boss, and nothing else. The same name is written on every
// run, so the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name. Three words, no sentence, no slogan. "Choir" gives it scale —
// many voices at once, the sound of a last encounter — while "Hollow"
// turns those voices dead and empty, which is the menace. It is a name
// you can say aloud and remember days later, and it borrows no familiar
// fantasy or sci-fi parts: no dark lord, no shadow king, no void dragon.
// The split of labour is deliberate: "Choir" carries the scale, "Hollow"
// carries the threat, and "The" makes it a title rather than a description.
const LINE = "The Hollow Choir";

// The gate allows 1 to 60 characters, and the brief wants one to three
// words. Refuse to write anything outside either, so a bad name can never
// reach the judge.
const words = LINE.split(/\s+/).filter(Boolean).length;
if (LINE.length < 1 || LINE.length > 60) {
  throw new Error(`name is ${LINE.length} chars, outside the 1-60 gate`);
}
if (words < 1 || words > 3) {
  throw new Error(`name is ${words} words, outside the 1-3 word brief`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars, ${words} words to ${outPath}`);
