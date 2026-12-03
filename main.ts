import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence excuse for arriving late to a meeting.
// Chosen for the biggest absurd leap with a clean payoff twist at the end:
// an arrested Uber driver, and the police themselves insisting on
// dropping the passenger off — the authorities become the chauffeurs.
const entry =
  "Sorry I'm late — my Uber driver got arrested mid-ride, and the police insisted on dropping me off themselves.";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
