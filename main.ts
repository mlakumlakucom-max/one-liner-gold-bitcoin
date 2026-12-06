import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: Gold or Bitcoin, one year out.
// Revised: tighter — same pick, same supply-vs-issuance angle,
// same risk, 133 chars (gate is 1–140).
const ENTRY =
  "Bitcoin: fixed 21M supply beats gold's ~2% yearly growth as rates fall — unless a sharp drawdown sends holders fleeing back to metal.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
