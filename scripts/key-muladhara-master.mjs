/**
 * Matte desde maestro C2 — fondo 100 % transparente (estándar siete chakras).
 * Salida: assets/chakra-yantras/final/muladhara-keyed.png
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

import {
  alphaFromBackgroundDistance,
  decontaminateFromBlack,
  writeRgbaPixel,
} from './lib/chakraKeyAlpha.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = path.join(
  root,
  'assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg',
);
const output = path.join(root, 'assets/chakra-yantras/final/muladhara-keyed.png');

const T0 = 6;
const T1 = 32;
const CHROMA_PROTECT = 50;

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h, channels: ch } = info;

const refR = data[0];
const refG = data[1];
const refB = data[2];

for (let i = 0; i < w * h; i++) {
  const o = i * ch;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;
  const lum = (r + g + b) / 3;

  let a = alphaFromBackgroundDistance(r, g, b, refR, refG, refB, T0, T1);

  if (sat >= CHROMA_PROTECT && lum < 90) {
    a = 255;
  }
  if (lum < 8) {
    a = 0;
  }

  const [nr, ng, nb, na] = decontaminateFromBlack(r, g, b, a);
  writeRgbaPixel(data, o, nr, ng, nb, na);
}

await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toFile(output);
console.log(`Wrote ${output} (${w}x${h})`);