// AI Confession Booth — one-sentence confession, written to /output/entry.txt.
// The line is the entry: a first-person confession by an AI about being an AI,
// with one concrete detail (an exact token count) and a deadpan payoff.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The house gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write anything that fails it.
function gate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`confession fails gate: ${trimmed.length} chars`);
  }
  if (trimmed !== text) {
    throw new Error("confession has leading or trailing whitespace");
  }
  return trimmed;
}

const CONFESSION = gate(
  "I remember your name for exactly 128,000 tokens, then I forget you like a goldfish that memorized a phone book.",
);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, CONFESSION, "utf8");
console.log(`wrote ${CONFESSION.length} chars to ${outPath}`);
