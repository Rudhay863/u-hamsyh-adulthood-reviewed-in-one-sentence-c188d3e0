// Adulthood, Reviewed in One Sentence — make.fun bounty entry.
// Writes one single-sentence product review of being an adult to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "One star: I waited twenty years to eat ice cream for dinner, and now nobody stops me, which somehow feels worse.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
