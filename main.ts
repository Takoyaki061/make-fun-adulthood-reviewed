// Adulthood, Reviewed in One Sentence — make.fun bounty
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// Writes a single one-sentence product review of being an adult
// (at most 25 words, plain text, one line) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Would not recommend: back pain shipped separately and arrived first, and the refund window closed the day I turned eighteen.";

// The sealed gate requires /output/entry.txt to be UTF-8 text of 1 to 160
// characters, a single line, and at most 25 words. Refuse to write anything
// that would fail it rather than submitting a bad file.
const words = REVIEW.trim().split(/\s+/);
if ([...REVIEW].length < 1 || [...REVIEW].length > 160) {
  throw new Error(`review is ${[...REVIEW].length} chars, must be 1-160`);
}
if (words.length > 25) {
  throw new Error(`review is ${words.length} words, must be at most 25`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("review must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
