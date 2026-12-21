import { mkdirSync, writeFileSync } from "node:fs";

// One short text from Grandpa: an emoji mix-up, Grandma's reply,
// and fifty years of marriage summed up in the last three words.
const line =
  "I tried to text your grandma a kiss and sent a tractor emoji by mistake. She replied, 'Finally, something useful.' I married correctly. - Grandpa";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be one line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
