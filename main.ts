import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI coworker wrote 'per my last prompt' in Slack — congratulations, we've taught it passive aggression.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
