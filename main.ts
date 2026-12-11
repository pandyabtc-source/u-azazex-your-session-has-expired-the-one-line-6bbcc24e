/**
 * Entry for the "Your Session Has Expired: The One-Line Version That Hurts" make.fun bounty.
 *
 * Output: Writes the exact 146-character reply with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Your session has expired. Please log in again. Your 2,000-word form is gone, your cart is empty, and the password you just reset is already wrong.";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  if (readFileSync(outputPath, "utf8") !== ENTRY) {
    throw new Error("Written entry does not match the expected text.");
  }
}

writeEntry();
