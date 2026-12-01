import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Ketchup on scrambled eggs isn't a crime, it's chemistry: the vinegar wakes up the butter, the sweet meets the salt, and suddenly breakfast tastes like it meant to do that all along.";

// Guard: never submit an empty or over-long entry silently.
if (!line || line.length > 240) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${line.length} chars)`);
