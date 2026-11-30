import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Ketchup on scrambled eggs isn't a crime, it's chemistry: the vinegar wakes up the butter, the sweet meets the salt, and suddenly breakfast tastes like it meant to do that all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
