import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Name: DEAD LETTER OFFICE",
  "Hook: You sort mail for the dead, and every letter you deliver, burn, or forge quietly rewrites one living person's tomorrow.",
  "Core loop: In the first 30 seconds a letter lands for a man buried yesterday; you read its three lines, choose deliver, burn, or forge a reply, and watch his widow's day change on a tiny street map before the next envelope slides in.",
  "Why replay: Every shift deals a new stack of letters whose senders, secrets, and feuds chain differently — burn one apology and two strangers never meet — while the office ledger tracks lives bent, and a perfect shift unlocks the one letter addressed to you.",
].join("\n");

// Gate: UTF-8 text of 1 to 800 characters, not only whitespace.
// Brief also caps entries at 120 words; enforce both so the pitch can never drift.
if (entry.length < 1 || entry.length > 800) throw new Error("entry length out of range");
if (entry.trim().split(/\s+/).length > 120) throw new Error("entry word count out of range");
if (entry.split("\n").length !== 4) throw new Error("entry must be exactly four lines");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
