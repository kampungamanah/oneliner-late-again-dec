import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — I got here early, sat in my car scrolling for 'one minute,' and that minute brought its whole family.";

// The bounty caps the excuse at 140 characters on a single line;
// fail loudly rather than silently submitting an invalid entry.
if (line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 140 characters (got ${line.length})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
