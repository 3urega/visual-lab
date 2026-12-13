export type Rgb = [number, number, number];

export function hexToRgb(hex: string): Rgb {
  const raw = hex.replace('#', '').trim();
  const expanded =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw;
  if (expanded.length !== 6) {
    return [1, 1, 1];
  }
  const n = Number.parseInt(expanded, 16);
  if (Number.isNaN(n)) {
    return [1, 1, 1];
  }
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}