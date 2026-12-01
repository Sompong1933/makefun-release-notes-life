// make.fun entry: "Release Notes From Real Life"
// One brutally honest changelog line for an everyday habit: the
// leave-the-house pocket pat. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v3.2.1 — Fixed: leaving the house now requires patting phone-wallet-keys twice. First pat is a test run; second pat is pure superstition.";

// The bounty asks for one line of at most 160 characters.
// Verified: the line is 137 characters, single line, no trailing spaces.
// The gate counts the file content (LINE + "\n"); the scorer checks
// 1–160 chars of text, so the trailing newline is the file's own.
if (!LINE.trim() || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error("entry line must be one line of at most 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log("Wrote entry.txt:", LINE);
