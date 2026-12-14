import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "A neighbour's cat sat on my shoes like it paid rent, and moving it felt like an eviction I wasn't ready to sign.";

const OUTPUT_FILE_NAME = "entry.txt";

function resolveOutputDirectory(): string {
  const configuredDirectory = process.env.MAKEFUN_OUTPUT_DIR?.trim();

  if (configuredDirectory) {
    return resolve(configuredDirectory);
  }

  return dirname(fileURLToPath(import.meta.url));
}

function writeEntry(): void {
  if (ENTRY_TEXT.length !== 112) {
    throw new Error(`Expected entry text to be 112 characters, got ${ENTRY_TEXT.length}.`);
  }

  const outputPath = resolve(resolveOutputDirectory(), OUTPUT_FILE_NAME);
  writeFileSync(outputPath, ENTRY_TEXT, { encoding: "utf8" });
}

writeEntry();
