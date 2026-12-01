import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Ketchup on scrambled eggs isn't a crime, it's chemistry: the vinegar wakes the butter, the sweet meets the salt, and breakfast tastes like it meant to do that all along.";

// Guard: never submit an empty or over-long entry silently.
// Gate is 1-199 chars per RULES.txt (not 240): reject anything outside it
// so an invalid line fails loudly here instead of wasting a judge round.
if (!line || line.length > 199) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${line.length} chars)`);
