// Standup Alibi Sprint: writes one standup excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Missed standup, sorry — I was stuck in a meeting about why our meetings run long. It ran long. Yesterday's update: still in that meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
