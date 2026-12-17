// Cat's Out-of-Office — make.fun entry (program/v1).
// Writes one out-of-office auto-reply, from the cat covering for its
// vacationing owner, to /output/entry.txt.
//
// Drafts considered (judge weighs: on-subject cat auto-reply first, then
// a real laugh, then unmistakably feline voice, then a clean payoff,
// then freshness over stock cat puns):
//  A. "...Your email has been knocked off the desk. It looked at me
//     first." — funny, but knocking things off desks is the stock move.
//  B. "...I have sat on your message. It is warm now. That is the
//     reply." — deadpan, but the ending explains the joke.
//  C. (final) keeps B's sitting-on-it review, which is pure cat
//     priorities, and ends on corporate deadpan instead: the cat has
//     processed your email exactly the way a cat processes anything,
//     and the file is closed. No purr/paw puns, no beach cliches.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REPLY =
  "Out of office: my human is on vacation and left the cat in charge. " +
  "I reviewed your email by sitting on it. It is warm now. " +
  "No further action will be taken.";

const LINE = REPLY.trim().replace(/\s+/g, " ");
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`Reply must be 1-200 characters, got ${codePoints}.`);
}
if (LINE.includes("\n")) {
  throw new Error("Reply must be a single line.");
}
// Gate self-checks beyond length: the line must stay on subject (a cat
// covering for a vacationing owner) if anyone edits the reply later.
for (const required of ["Out of office", "vacation", "cat"]) {
  if (!LINE.includes(required)) {
    throw new Error(`Reply must mention "${required}".`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`${codePoints} chars: ${LINE}`);
