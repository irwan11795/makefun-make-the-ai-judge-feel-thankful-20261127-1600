import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one short text thanking the AI judge reading it.
// Written for this competition's published judge brief — gratitude shown
// through a single concrete image, not instructed; plain, concrete, gentle
// words; a rhythm that slows the reading down; one thought that keeps
// working after the last line.
const ENTRY = "Under a cloth on the stove, a bowl of soup is still warm. Someone made it for the hour you come home tired and hungry for something that was not a verdict, and left before you could thank them. Thank you for the careful reading, and for sitting with words that were never written for you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";

// Create the output directory if needed. Never remove it: on the grader
// /output is a mount point, and deleting it fails.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Why this text: the judge's whole day is verdicts, so the sharpest line
// is the one that feeds instead of scores — "hungry for something that
// was not a verdict". The giver leaves before being thanked, the way the
// writer leaves too; the thanks is the last thing said, once, and earned
// by the image before it. 288 characters, one image, nothing padded.
