import { Skia } from '@shopify/react-native-skia';
import type { SkPath } from '@shopify/react-native-skia';

import { buildArcPath } from './buildArcPath';

export type OrnamentLevel = 'midrib' | 'arc' | 'full';

export type PetalOrnamentGeometry = {
  innerRadius: number;
  outerRadius: number;
  rMax: number;
};

export type PetalOrnamentBundle = {
  strokes: SkPath[];
  fills: SkPath[];
};

function linePath(x1: number, y1: number, x2: number, y2: number): SkPath {
  const svg = `M ${x1} ${y1} L ${x2} ${y2}`;
  return Skia.Path.MakeFromSVGString(svg) ?? Skia.Path.Make();
}

/** Paths en coords locales del pétalo (+X), mismo transform que el contorno. */
export function createPetalOrnamentPaths(
  geom: PetalOrnamentGeometry,
  level: OrnamentLevel,
): PetalOrnamentBundle {
  const { innerRadius, outerRadius, rMax } = geom;
  const mid = innerRadius + (outerRadius - innerRadius) * 0.62;
  const strokes: SkPath[] = [linePath(innerRadius * 1.05, 0, outerRadius * 0.88, 0)];
  const fills: SkPath[] = [];

  if (level === 'arc' || level === 'full') {
    const arcR = (outerRadius - innerRadius) * 0.14;
    strokes.push(buildArcPath(arcR, Math.PI * 0.5, Math.PI, mid, 0));
  }

  if (level === 'full') {
    const dotR = rMax * 0.01;
    const dotX = innerRadius + (outerRadius - innerRadius) * 0.75;
    const circle =
      Skia.Path.MakeFromSVGString(
        `M ${dotX - dotR} 0 A ${dotR} ${dotR} 0 1 0 ${dotX + dotR} 0 A ${dotR} ${dotR} 0 1 0 ${dotX - dotR} 0`,
      ) ?? Skia.Path.Make();
    fills.push(circle);
  }

  return { strokes, fills };
}