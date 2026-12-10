// BTC Tomorrow: The Sharpest One-Line Call — one-sentence entry.
// The program writes the BTC close call to /output/entry.txt
// and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

// Anchors behind the call (checked live 2026-12-11, ~06:35 WIB):
// BTC ~$47,100 after a -6.4% day; $46,400 is the next support traders
// have marked, $50,000 is the level the rebound failed to reclaim,
// and the driver is the hot 3.7% November CPI print after the Fed's
// 25bp hike to 4.00-4.25% on Dec 9. Direction is down, no hedge.
const LINE =
  "BTC closes Saturday, December 12 at $46,400 as hot 3.7% November CPI kills the $50,000 reclaim and hands the tape to sellers.";

// The gate only accepts 1-160 characters: fail loudly here instead of
// shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}

// The brief requires exactly one sentence. A decimal point (as in 3.7%)
// is not a sentence break, so only a terminator followed by a space and
// a capital letter counts as a second sentence.
const BODY = LINE.replace(/\.$/, "");
if (/[.!?]\s+[A-Z]/.test(BODY)) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
