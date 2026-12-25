// The toaster finally speaks for itself: one line, first person, no apology.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Three years you never emptied my crumb tray, so I cremated your sourdough — consider it rent for the ashes I sleep in.";

// Refuse to ship anything the scorer would bounce: exactly one line,
// somewhere between a single character and the 160-character ceiling.
const tally = [...excuse].length;
if (excuse.includes("\n") || tally < 1 || tally > 160) {
  throw new Error(`excuse must be one line of 1-160 characters, got ${tally}`);
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse + "\n", "utf8");
console.log(`Wrote ${[...excuse].length} characters to ${target}`);
