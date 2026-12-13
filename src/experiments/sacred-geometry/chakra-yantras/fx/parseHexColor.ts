/** RGB 0–1 para uniformes SkSL. */
export function parseHexColorRgb(hex: string): [number, number, number] {
  const raw = hex.replace('#', '').trim();
  const expanded =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw;
  const n = Number.parseInt(expanded, 16);
  if (Number.isNaN(n)) {
    return [1, 0.4, 0.1];
  }
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}