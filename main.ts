import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "I quit heating at 0:47 \u2014 the spinning's just me finishing the song.";

const charCount = [...entryLine].length;
if (charCount < 1 || charCount > 280 || entryLine.trim().length === 0) {
  throw new Error(`entry gate failed: ${charCount} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine, "utf8");
