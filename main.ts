import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Fixed: Brain's 3 a.m. 'remember that cringe moment from 2014?' cron job disabled; shame now batch-processes 9-to-5 only.";

const charCount = [...entry].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1 to 160 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
