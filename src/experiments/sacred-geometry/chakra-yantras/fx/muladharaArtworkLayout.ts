export type ArtworkLayout = {
  cx: number;
  cy: number;
  size: number;
  x: number;
  y: number;
};

/** Encuadre normalizado del símbolo en el canvas (simetría frontal). */
export function computeArtworkLayout(
  width: number,
  height: number,
  artworkScale: number,
): ArtworkLayout {
  const minDim = Math.min(width, height);
  const size = minDim * artworkScale;
  const cx = width / 2;
  const cy = height / 2;
  return {
    cx,
    cy,
    size,
    x: cx - size / 2,
    y: cy - size / 2,
  };
}

/** Radios relativos al half-size del artwork (calibrados a C2 retouched). */
export const ENERGY_RING_RADIUS = {
  outer: 0.46,
  inner: 0.17,
  core: 0.09,
} as const;

export const PETAL_HIGHLIGHT_RADIUS = 0.41;