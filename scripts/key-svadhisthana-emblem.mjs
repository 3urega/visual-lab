/**
 * Matte suave: elimina damero y negro puro del emblema fuente.
 * Salida: assets/chakra-yantras/final/svadhisthana-keyed.png
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

import {
  decontaminateFromBlack,
  isFakeCheckerboardBackground,
  writeRgbaPixel,
} from './lib/chakraKeyAlpha.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = path.join(
  root,
  'assets/chakra-yantras/concepts/svadhisthana-emblem-source.png',
);
const output = path.join(root, 'assets/chakra-yantras/final/svadhisthana-keyed.png');

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h, channels: ch } = info;

for (let i = 0; i < w * h; i++) {
  const o = i * ch;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;
  const lum = (r + g + b) / 3;

  const nearBlack = lum < 10;
  let a = 255;

  if (isFakeCheckerboardBackground(sat, lum) || nearBlack) {
    a = 0;
  } else if (lum < 28) {
    a = Math.min(255, Math.max(0, Math.round((lum - 6) * 14)));
  }

  const [nr, ng, nb, na] = decontaminateFromBlack(r, g, b, a);
  writeRgbaPixel(data, o, nr, ng, nb, na);
}

await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toFile(output);
console.log(`Wrote ${output} (${w}x${h})`);