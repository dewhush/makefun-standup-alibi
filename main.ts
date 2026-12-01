// Standup Alibi Sprint: writes one standup excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I missed standup — my yesterday update was still loading, and by the time it finished, it had become today's blocker.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
