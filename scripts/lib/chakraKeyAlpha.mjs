/**
 * Utilidades de matte — fondo transparente (alpha 0), sin negro en bordes para blur Skia.
 */

/** Quita contaminación de fondo negro en píxeles semitransparentes (straight alpha). */
export function decontaminateFromBlack(r, g, b, a) {
  if (a <= 0) {
    return [0, 0, 0, 0];
  }
  if (a >= 255) {
    return [r, g, b, a];
  }
  const f = 255 / a;
  return [
    Math.min(255, Math.round(r * f)),
    Math.min(255, Math.round(g * f)),
    Math.min(255, Math.round(b * f)),
    a,
  ];
}

export function writeRgbaPixel(data, offset, r, g, b, a) {
  data[offset] = r;
  data[offset + 1] = g;
  data[offset + 2] = b;
  data[offset + 3] = a;
}

/** Damero / blanco típico de PNG “con transparencia falsa” (sin canal alpha). */
export function isFakeCheckerboardBackground(sat, lum) {
  return sat < 30 && lum > 65;
}

export function rgbDistance(r, g, b, r0, g0, b0) {
  const dr = r - r0;
  const dg = g - g0;
  const db = b - b0;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/** Matte suave por distancia al color de referencia (esquina = fondo). */
export function alphaFromBackgroundDistance(r, g, b, r0, g0, b0, t0, t1) {
  const d = rgbDistance(r, g, b, r0, g0, b0);
  if (d <= t0) {
    return 0;
  }
  if (d >= t1) {
    return 255;
  }
  return Math.round((255 * (d - t0)) / (t1 - t0));
}