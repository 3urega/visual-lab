import { Skia } from '@shopify/react-native-skia';
import type { SkPath } from '@shopify/react-native-skia';

export type MuladharaLayoutInput = {
  cx: number;
  cy: number;
  scale: number;
  petalLength: number;
  squareSize: number;
  ringThickness: number;
};

export type MuladharaLayout = MuladharaLayoutInput & {
  outerRingRadius: number;
  innerRingRadius: number;
  diskRadius: number;
  binduRadius: number;
  /** Pétalo de loto en coords locales (+X); rotar 0°, 90°, 180°, 270° alrededor del centro. */
  lotusPetalLocal: SkPath;
  squarePath: SkPath;
  trianglePath: SkPath;
};

function pathFromSvg(svg: string): SkPath {
  return Skia.Path.MakeFromSVGString(svg) ?? Skia.Path.Make();
}

/** Silueta de pétalo de loto: base ancha en innerRadius, punta en +X; no comparte vértice polar con otros pétalos. */
function createMuladharaLotusPetalLocal(
  innerRadius: number,
  outerRadius: number,
  maxWidth: number,
): SkPath {
  const length = Math.max(0.001, outerRadius - innerRadius);
  const halfW = Math.min(maxWidth, length * 0.48);
  const bellyX = innerRadius + length * 0.54;
  const tipX = innerRadius + length * 0.98;
  const tipRound = length * 0.12;
  const baseCupY = halfW * 0.42;

  const svg = [
    `M ${innerRadius} 0`,
    `Q ${innerRadius + length * 0.06} ${baseCupY} ${bellyX} ${halfW}`,
    `C ${bellyX + length * 0.2} ${halfW * 0.82} ${tipX - tipRound * 2.2} ${halfW * 0.18} ${tipX} 0`,
    `C ${tipX - tipRound * 2.2} ${-halfW * 0.18} ${bellyX + length * 0.2} ${-halfW * 0.82} ${bellyX} ${-halfW}`,
    `Q ${innerRadius + length * 0.06} ${-baseCupY} ${innerRadius} 0`,
    'Z',
  ].join(' ');

  return pathFromSvg(svg);
}

/** Rotaciones cardinales en radianes (convención Skia del lab). */
export const MULADHARA_PETAL_ROTATIONS = [
  0,
  Math.PI / 2,
  Math.PI,
  (3 * Math.PI) / 2,
] as const;

export function computeMuladharaLayout(input: MuladharaLayoutInput): MuladharaLayout {
  const { cx, cy, scale, petalLength, squareSize, ringThickness } = input;
  const s = scale;

  const outerRingRadius = 0.4 * s;
  const innerRingRadius = outerRingRadius - ringThickness * s;
  const diskRadius = s * 0.205;
  const binduRadius = s * 0.028;

  const petalInner = diskRadius * 0.62;
  const petalOuter = Math.min(petalInner + petalLength * s, innerRingRadius * 0.94);
  const petalMaxWidth = s * 0.112;

  const lotusPetalLocal = createMuladharaLotusPetalLocal(petalInner, petalOuter, petalMaxWidth);

  const half = (squareSize * s) / 2;
  const squarePath = pathFromSvg(
    `M ${cx - half} ${cy - half} H ${cx + half} V ${cy + half} H ${cx - half} Z`,
  );

  const inset = half * 0.1;
  const trianglePath = pathFromSvg(
    [
      `M ${cx} ${cy + half - inset}`,
      `L ${cx - half + inset} ${cy - half + inset}`,
      `L ${cx + half - inset} ${cy - half + inset}`,
      'Z',
    ].join(' '),
  );

  return {
    ...input,
    outerRingRadius,
    innerRingRadius,
    diskRadius,
    binduRadius,
    lotusPetalLocal,
    squarePath,
    trianglePath,
  };
}