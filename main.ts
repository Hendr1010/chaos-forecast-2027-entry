// The 2027 Chaos Forecast Open — one-line forecast writer.
//
// Writes a single 137-character forecast line to <output>/entry.txt.
// The line is fixed text: a dated April 2027 scene (car plant, 4,000
// workers idled, 900 unsold cars, gate sign) that traces the shock to
// jobs, trade and credit in one hearing. No network, no randomness,
// no clock reads: the same input always produces the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "April 2027: the car plant idles 4,000 workers, the lot holds 900 unsold cars, and the gate sign reads: 'No shifts. No buyers. No credit.'";

const MAX_CHARS = 140;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`forecast must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.trim() === "") {
    throw new Error("forecast must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("forecast must be a single line");
  }
}

function verifyWritten(target: string, expected: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== expected) {
    throw new Error(
      `read-back mismatch: file holds ${back.length} chars, expected ${expected.length}`,
    );
  }
  const bytes = Buffer.byteLength(back, "utf8");
  if (bytes !== expected.length) {
    throw new Error(`non-ASCII bytes detected: ${bytes} bytes for ${expected.length} chars`);
  }
}

function main(): void {
  checkLine(FORECAST);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, FORECAST, "utf8");
  verifyWritten(target, FORECAST);
  const bytes = Buffer.byteLength(FORECAST, "utf8");
  console.log(`wrote ${target}: ${FORECAST.length} chars, ${bytes} bytes`);
  console.log(FORECAST);
}

main();
