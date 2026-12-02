import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";

const TEXT =
  "Rice cooker, 2026: a lidded electric pot with a single button that boiled rice, held it warm for hours, and played a short tune when finished, because the household trusted its judgment more than their own.";

function validate(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry text must not be empty or only whitespace");
  }
  if (text.length > 280) {
    throw new Error(`entry text is ${text.length} characters, over the 280 limit`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry text must be a single sentence ending with a full stop");
  }
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry text must be exactly one sentence, found ${sentences.length}`);
  }
}

function main(): void {
  validate(TEXT);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Clear only the output directory's children, never the directory itself:
  // the grader mounts /output as a bind mount and removing it throws EBUSY.
  for (const child of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, child), { recursive: true, force: true });
  }
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), TEXT, "utf8");
}

main();
