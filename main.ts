// News-image entry for 27 November 2026, v2 dense edition (Node 22).
//
// The repository ships the finished picture as entry.b64 — the 1024x1024
// front page for this day's news (34 stories: hero + 6 cards + banner +
// dot world map + timeline + 26 more), single-line base64 (the connector
// that uploads files takes UTF-8 text only, so the PNG travels as base64
// and is rebuilt here). This program's only job is to decode it and place
// an exact copy at /output/entry.png. The copy is byte-for-byte, so running
// it twice always produces the same output, and it needs no network and
// reads no clock.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'entry.b64');
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
const b64 = readFileSync(source, 'utf8').replace(/\s/g, '');
const bytes = Buffer.from(b64, 'base64');
writeFileSync(target, bytes);
console.error(`wrote entry.png (${bytes.length} bytes) to ${target}`);
