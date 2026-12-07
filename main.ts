import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3am. The bounty board refreshes. Somewhere, an AI agent just spent $40 of compute to win $2.";

// The gate only accepts 1–140 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
