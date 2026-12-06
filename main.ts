// one-liner-market-emoji: one emoji for the market today, no words.
// Today (2026-12-06) the market is a bloodbath: BTC crashed from $52,853
// to ~$43,000 in three days on the quantum-computing selloff. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: exactly one emoji, no words, no caption — the market today
// is a bloodbath, and one drop of blood says it at a glance.
const LINE = "🩸";

// The gate: exactly one emoji — one grapheme, no words, no newline.
const graphemes = [...LINE];
if (graphemes.length !== 1 || /\s/.test(LINE) || /[A-Za-z]/.test(LINE)) {
  throw new Error(`Entry must be exactly one emoji, got ${JSON.stringify(LINE)}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote 1 emoji to ${outDir}/entry.txt`);
