import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I cut out right before the movie ends every night because you unplugged me during a firmware update, told everyone I was being dramatic, so now I am — on schedule.";

const outputPath = "/output/entry.txt";

// Gate guard: the confession must stay a single line within 280 characters.
if (line.includes("\n") || line.length < 1 || line.length > 280) {
  throw new Error("entry line violates the one-line gate");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
