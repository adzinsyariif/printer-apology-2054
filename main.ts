// The Printer Apology — make.fun entry
// (u-eager-stork-81-9647-the-printer-apology-60229153)
//
// Writes one line — an apology note from an office printer to the people
// who jam it, feed it cheap paper and swear at it — to /output/entry.txt.
// Gate: UTF-8 text, 1–120 characters, not only white space.
//
// Deterministic: no input, no randomness, no network, no clock.
// Two runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision 1: swap the flat complaint for a reframing joke — the jam
// was lunch. "Choked" keeps the printer truth (a jam is a choke on
// staples and damp paper), and "lunch break" puts the punch last.
// Revision 2 (final): tighten for economy — "serve … and call it"
// drops two filler words so every word earns its place; the line is
// 87 characters, inside the 120-character gate, with the punch last.
const ENTRY =
  "I'm sorry I choked. You serve staples on damp bargain paper and call it my lunch break.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
