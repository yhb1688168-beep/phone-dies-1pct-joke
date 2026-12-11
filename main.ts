// Phone Dies at 1%: One-Line Joke Contest
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "My phone hit 1%, showed me my whole life flashing by, then died before I could screenshot it.";
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
