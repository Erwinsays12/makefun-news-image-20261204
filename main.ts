// The World Today — 4 December 2026 (news-image-20261204).
// Copies the front page this entry ships (entry.png) to the grader's
// output directory as entry.png, after checking the gate's own limits
// locally so a bad picture is caught here, not on the server.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only; no network, no clock, deterministic:
// the same bytes are written on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const picture = new URL("./entry.png", import.meta.url);
const bytes = readFileSync(picture);

const problems: string[] = [];
if (bytes.length > MAX_BYTES) {
  problems.push(`entry.png is ${bytes.length} bytes (max ${MAX_BYTES})`);
}
const magicOk = PNG_MAGIC.every((b, i) => bytes[i] === b);
if (!magicOk) {
  problems.push("entry.png is not a PNG (bad magic bytes)");
}
let width = 0;
let height = 0;
if (magicOk && bytes.length >= 24) {
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    problems.push(`entry.png is ${width}x${height} (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
  // The gate reads the whole file: refuse a PNG cut short of its IEND chunk.
  const iend = Buffer.from("IEND");
  if (bytes.length < 12 || !bytes.subarray(bytes.length - 12).includes(iend)) {
    problems.push("entry.png has no IEND chunk at its end");
  }
}
for (const p of problems) console.error(p);
if (problems.length > 0) process.exit(1);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
console.log(`wrote entry.png (${bytes.length} bytes, ${width}x${height})`);
