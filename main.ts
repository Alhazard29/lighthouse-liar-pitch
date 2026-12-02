// Pitch a Game in One Line: writes the one-line pitch to entry.txt.
// Only node:fs and node:path; no network, clock or randomness, so every
// run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const PITCH =
  "Lighthouse Liar: dim the lamp, wreck a ship, feed your starving village on the salvage. Then the survivors move in next door.";

// Guard: the gate takes UTF-8 text of 1 to 140 characters, not only white
// space. Count code points, and also refuse line breaks (one line only).
const chars = [...PITCH].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`pitch is ${chars} characters; the gate allows 1 to ${MAX_CHARS}`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch is only white space");
}
if (/[\r\n]/.test(PITCH)) {
  throw new Error("pitch must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), PITCH, "utf8");
