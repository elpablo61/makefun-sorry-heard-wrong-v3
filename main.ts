import { mkdirSync, writeFileSync } from "node:fs";

// Sorry, I Heard That Wrong — a smart speaker apologising in one line (gate: 1-140 chars).
const line =
  "Sorry, Mr. Chen. At 3:04 a.m. you said 'snooze.' I heard 'news.' I have read you the news. All of it.";

// The gate takes 1-140 characters: refuse anything outside it.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, gate needs 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

// One mishearing, one undercut: snooze -> news, and the speaker read all of it.
