import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence of room, then the four words that ended the interview.
// The panel, the question, and the regret all arrive before the quote.
const entry =
  "Final interview, whole panel watching, I answered why I left my last job: 'They finally caught me.'";

const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must stay on one line");
}
// Structural check: one context sentence, then a quoted line of
// exactly four words closing the entry.
const quote = entry.match(/'([^']+)'\s*$/);
if (!quote) {
  throw new Error("entry must end with the quoted spoken line");
}
const spokenWords = quote[1].replace(/[.!?]+$/, "").split(/\s+/).filter(Boolean);
if (spokenWords.length !== 4) {
  throw new Error(`spoken line must be four words, got ${spokenWords.length}`);
}
if (!entry.slice(0, quote.index).includes("whole panel watching")) {
  throw new Error("context sentence must set the room before the quote");
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${chars} chars to ${outPath}`);
