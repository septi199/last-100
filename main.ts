// last-100 — entry program for make.fun's "What You'd Do With Your Last $100" bounty.
//
// The bounty asks for one line of at most 280 characters saying exactly what
// the entrant would spend their last $100 on and why. A judge model ranks the
// lines two at a time and keeps the ones that are concrete, honest and
// understood on one read.
//
// The entry itself: rice, cooking oil and phone credit for the family —
// because when it is your last hundred you do not invest in the future,
// you buy next week. It names a concrete buy (three everyday things), the
// amount (the last $100), the moment (down to the last hundred) and the why
// (next week, not the future). The turn is the last clause: the honest
// confession that survival beats ambition when the money runs out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, built as head + tail so the setup and the turn stay
// separate pieces of one sentence.
const HEAD =
  "My last $100 buys rice, cooking oil, and phone credit for my family, because ";
const TAIL =
  "when it's your last hundred you don't invest in the future — you buy next week.";
const ENTRY = HEAD + TAIL;

// Entry limits for this bounty, kept next to the text they guard.
const LIMITS = { maxChars: 280, singleLine: true };

// A tiny writer that owns validation and the file write together, so the
// entry can never reach disk without passing the scorer's shape first.
class EntryWriter {
  private readonly text: string;
  private readonly outDir: string;

  constructor(text: string, outDir: string) {
    this.text = text;
    this.outDir = outDir;
  }

  private check(): void {
    if (this.text.length === 0 || this.text.trim().length === 0) {
      die("entry is empty");
    }
    if (this.text.length > LIMITS.maxChars) {
      die(`entry is ${this.text.length} chars, over the ${LIMITS.maxChars} limit`);
    }
    if (LIMITS.singleLine && this.text.includes("\n")) {
      die("entry must be a single line");
    }
  }

  run(): void {
    this.check();
    mkdirSync(this.outDir, { recursive: true });
    const target = join(this.outDir, "entry.txt");
    writeFileSync(target, this.text, "utf8");
    console.log(`wrote ${target} (${this.text.length} chars)`);
    console.log(this.text);
  }
}

function die(message: string): never {
  console.error(`last-100: ${message}`);
  process.exit(1);
}

new EntryWriter(ENTRY, process.env.MAKEFUN_OUTPUT_DIR ?? "/output").run();
