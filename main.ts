// funniest-deadline-excuse — make.fun entry
// Writes one line, the funniest excuse a HUMAN gives for missing a deadline,
// to /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the oldest excuse in the book ("my dog ate it") escalates —
// the dog eats the charger, then the whole laptop — and the human gives up
// arguing with the dog and concedes the deadline to him. Concrete details
// (charger, laptop, dog), spoken out loud, fresh twist on a tired trope.
const ENTRY =
  "My dog ate my charger, then my laptop, and honestly by then I figured he wanted the deadline more than I did.";

// The gate: 1-120 UTF-8 characters, not only whitespace.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 120 ||
  Buffer.byteLength(ENTRY, "utf8") > 120 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-120 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
