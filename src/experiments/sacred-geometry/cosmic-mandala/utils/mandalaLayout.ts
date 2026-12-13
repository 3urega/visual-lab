const R_MAX_FRACTION = 0.38;

export type MandalaLayout = {
  cx: number;
  cy: number;
  dim: number;
  rMax: number;
  crown: {
    aOuter: number;
    bInner: number;
    bOuter: number;
    cInner: number;
    cOuter: number;
    dSeed: number;
    dGuide: number;
    eInner: number;
    eOuter: number;
    border: number;
  };
};

export function computeMandalaLayout(
  width: number,
  height: number,
  geometryScale: number,
): MandalaLayout {
  const dim = Math.min(width, height);
  const rMax = dim * R_MAX_FRACTION * geometryScale;
  return {
    cx: width * 0.5,
    cy: height * 0.5,
    dim,
    rMax,
    crown: {
      aOuter: rMax * 0.12,
      bInner: rMax * 0.1,
      bOuter: rMax * 0.28,
      cInner: rMax * 0.22,
      cOuter: rMax * 0.42,
      dSeed: rMax * 0.18,
      dGuide: rMax * 0.5,
      eInner: rMax * 0.5,
      eOuter: rMax * 0.78,
      border: rMax * 0.92,
    },
  };
}

/** Semiangulo del sector radial para que el pétalo no invada el vecino. */
export function petalHalfAngle(
  innerRadius: number,
  outerRadius: number,
  maxAngularWidth: number,
  count: number,
): number {
  const sector = Math.PI / count;
  const fromWidth = Math.atan2(maxAngularWidth, Math.max(innerRadius, outerRadius * 0.6));
  return Math.min(sector * 0.92, fromWidth);
}

export const CROWN_B_PETAL_COUNT = 8;
export const CROWN_C_PETAL_COUNT = 12;
export const CROWN_E_PETAL_COUNT = 8;