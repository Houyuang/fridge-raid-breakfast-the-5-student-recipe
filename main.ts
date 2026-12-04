// Entry point for the fridge-raid breakfast submission.
//
// This script has one job: find the recipe text stored in the file
// sitting alongside it, load that file, and echo its contents to
// standard output exactly as they are stored — nothing added,
// nothing trimmed.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import process from "node:process";

// Anchor the lookup to this module's own location so the program
// behaves the same no matter which directory it is launched from.
const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));

let entryText;
try {
  entryText = await readFile(entryPath, "utf8");
} catch {
  console.error(
    `Unable to read the entry file at ${entryPath}. ` +
      "Make sure entry.txt sits next to main.ts and run it again.",
  );
  process.exit(1);
}

// Send the loaded text to stdout untouched, preserving every byte
// of the original formatting (line breaks, spacing, punctuation).
process.stdout.write(entryText);
