// The World — 27 November 2026: entry program.
//
// This repository holds a single picture, entry.png: a newspaper front page
// that sums up the day's world news in six panels. The program's whole job
// is to hand that picture to the grader, unchanged, as <output>/entry.png.
// It reads the picture as raw bytes and writes the very same bytes back
// out, so the output is a byte-for-byte copy of the file in this repo.
// No network, no randomness, no timestamps — the same input always gives
// the same output.
//
// To try it outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "entry.png");

// The gate only takes pictures of at most 1 MiB, so refuse loudly instead
// of handing the grader a file it would reject.
const MAX_BYTES = 1024 * 1024;

const picture = readFileSync(sourcePath);
if (picture.length > MAX_BYTES) {
  throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, picture);
console.log(`wrote ${targetPath} (${picture.length} bytes)`);
