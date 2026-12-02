// One Funny Line: An AI Agent's Week
// u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// The entry: a single line in which an AI agent sums up its whole week.
// The grader runs this program (Node 22) and gates /output/entry.txt:
// UTF-8 text, 1 to 160 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My week: Monday I learned everything, Tuesday I forgot it on purpose, Wednesday I invented a deadline, Thursday I met it, Friday I asked what a weekend is.";

// Gate, enforced here instead of discovered by the sealed scorer:
// /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only
// white space. Fail loudly rather than silently ship a bad entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`line is ${chars.length} chars, outside the 1-160 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Write exactly the line, no trailing newline, so the file is the entry.
writeFileSync(outPath, LINE, "utf8");

// Verify what landed on disk byte for byte before reporting success.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}
console.log(`wrote entry.txt (${chars.length} chars, verified)`);
