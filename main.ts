// The World on Saturday 5 December 2026 — entry program.
//
// The poster is drawn once and shipped in this repository as poster.png.
// This program checks that the poster is a whole, valid PNG inside the
// competition limits (at most 1 MiB, exactly 1024 by 1024 pixels, every
// chunk's CRC correct), then copies it byte for byte to
// $MAKEFUN_OUTPUT_DIR/entry.png and confirms the copy with SHA-256.
// Node 22 standard library only; no network, no dependencies.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1048576;
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const posterPath = join(here, "poster.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
const outPath = join(outDir, "entry.png");

function die(reason) {
  throw new Error(`poster validation failed: ${reason}`);
}

// CRC-32 (IEEE 802.3) lookup table for PNG chunk checksums.
const table = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  table[n] = c >>> 0;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const poster = readFileSync(posterPath);

if (poster.length > LIMIT_BYTES) {
  die(`poster.png is ${poster.length} bytes, above the 1 MiB limit`);
}
if (poster.length < 8 || !poster.subarray(0, 8).equals(PNG_MAGIC)) {
  die("poster.png is not a PNG file");
}

// Step through every chunk (length, type, data, CRC), checking each CRC
// and confirming the file ends exactly at the IEND chunk.
let pos = 8;
let width = 0;
let height = 0;
let foundImageData = false;
let foundEnd = false;
while (pos + 8 <= poster.length) {
  const dataLen = poster.readUInt32BE(pos);
  const type = poster.toString("ascii", pos + 4, pos + 8);
  const dataFrom = pos + 8;
  const dataTo = dataFrom + dataLen;
  const crcTo = dataTo + 4;
  if (crcTo > poster.length) {
    die(`chunk ${type} extends past the end of the file`);
  }
  const stored = poster.readUInt32BE(dataTo);
  const computed = crc32(poster.subarray(pos + 4, dataTo));
  if (stored !== computed) {
    die(`chunk ${type} fails its CRC check`);
  }
  if (type === "IHDR") {
    if (dataLen !== 13) {
      die("IHDR chunk is not 13 bytes long");
    }
    width = poster.readUInt32BE(dataFrom);
    height = poster.readUInt32BE(dataFrom + 4);
    const depth = poster[dataFrom + 8];
    const colour = poster[dataFrom + 9];
    if (depth !== 8 || (colour !== 2 && colour !== 6)) {
      die(`unexpected IHDR: bit depth ${depth}, colour type ${colour}`);
    }
  }
  if (type === "IDAT") {
    foundImageData = true;
  }
  pos = crcTo;
  if (type === "IEND") {
    foundEnd = true;
    break;
  }
}
if (!foundImageData) {
  die("poster.png has no IDAT chunk");
}
if (!foundEnd) {
  die("poster.png has no IEND chunk");
}
if (pos !== poster.length) {
  die("poster.png has bytes after the IEND chunk");
}
if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
  die(`poster is ${width}x${height}, expected ${WANT_WIDTH}x${WANT_HEIGHT}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(posterPath, outPath);

// Byte-for-byte check of the written file against the shipped poster.
const posterHash = createHash("sha256").update(poster).digest("hex");
const written = readFileSync(outPath);
const writtenHash = createHash("sha256").update(written).digest("hex");
if (posterHash !== writtenHash) {
  die("entry.png differs from poster.png after copying");
}

console.log(`wrote ${outPath} (${written.length} bytes, sha256 ${writtenHash})`);
