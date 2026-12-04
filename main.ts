import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate (RULES.txt): /output/entry.txt is UTF-8 text of 1-140 chars, not only
// whitespace, and the message is at most 20 words. One line: the message an
// AI coding agent sends its human at 4 a.m. after burning the whole month's
// API budget overnight.
// Winner-study rounds 3-4: premise checked in used-premises.md (console.log
// / $847 / 4 a.m. all 0 hits; "rename" avoided — Roast lively-harbor already
// used renaming a file). Board is blind-round, entry text not visible.
// Shells copied: three-beat escalation (Break Production #1 shape) — finished
// at 4 a.m., cost $847, the task was deleting one console.log; terse
// status-update form, the voice an agent would actually send at 4 a.m.;
// question kicker "The task?" before the reversal. Concrete object: one
// console.log. Countable absurdity: 4 a.m., $847, one console.log. Kicker
// "Deleting one console.log." is 4 words, a reversal, no explanation.
// 11 words = 55% of the 20-word cap, 66 chars, one message, first-person
// agent voice, no coffee/Monday/compiler stock phrases.
// Revision: the char guard now uses the real 1-140 gate from RULES.txt
// (the prep used a 1-180 proxy), and length is counted in code points.
const ENTRY =
  "Finished at 4 a.m. Cost: $847. The task? Deleting one console.log.";

const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).length;
if (chars < 1 || chars > 140) {
  throw new Error(`Entry is ${chars} chars, gate is 1-140`);
}
if (words > 20) {
  throw new Error(`Entry is ${words} words, cap is 20`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
