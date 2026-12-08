// One Sentence That Fixes Coding Agents
//
// The failure mode: coding agents recall APIs from memory (and hallucinate
// signatures that never existed), then declare victory without ever closing
// the verification loop. This line attacks both ends of that loop: a
// verifiable trigger before the call (grep the real signature) and a hard
// stop condition after the edit (pasted green output, not a claim of one).
// It is imperative and paste-ready as a system-prompt line, unchanged.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Verify, do not recall: grep the codebase or docs for every API signature before you call it, rerun the failing test and full suite after each edit, and stop only on pasted green output.";

// Guard the contest constraints before anything is written: the entry must
// be a single sentence, on a single line, under 200 characters.
function validate(sentence: string): void {
  if (sentence.length < 1 || sentence.length > 199) {
    throw new Error(`sentence must be 1-199 characters, got ${sentence.length}`);
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  const terminators = sentence.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !sentence.endsWith(".")) {
    throw new Error("sentence must be exactly one sentence ending in a period");
  }
}

validate(SENTENCE);

// The harness reads entry.txt from the output directory; stdout is for humans.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, { encoding: "utf8", mode: 0o644 });
chmodSync(join(outputDir, "entry.txt"), 0o644); // umask can strip world-read; force it

console.log(SENTENCE);
