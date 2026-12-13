import { Group, Path, RadialGradient, vec } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import type { SkPath } from '@shopify/react-native-skia';

import type { PetalOrnamentBundle } from '../utils/createPetalOrnament';

type FillGradient = {
  inner: string;
  outer: string;
  midRadius: number;
  gradientRadius: number;
};

type Props = {
  cx: number;
  cy: number;
  path: SkPath;
  count: number;
  angleOffset?: number;
  fillColor?: string;
  fillOpacity?: number;
  fillGradient?: FillGradient;
  strokeColor?: string;
  strokeWidth?: number;
  strokeOpacity?: number;
  ornaments?: PetalOrnamentBundle;
  ornamentColor?: string;
  ornamentStrokeWidth?: number;
  ornamentOpacity?: number;
};

export function RadialPetalRing({
  cx,
  cy,
  path,
  count,
  angleOffset = 0,
  fillColor,
  fillOpacity = 0.3,
  fillGradient,
  strokeColor,
  strokeWidth = 0.7,
  strokeOpacity = 0.5,
  ornaments,
  ornamentColor,
  ornamentStrokeWidth = 0.35,
  ornamentOpacity = 0.35,
}: Props) {
  const indexes = useMemo(
    () => Array.from({ length: count }, (_, index) => index),
    [count],
  );

  const petalTransform = (angle: number) => [
    { translateX: cx },
    { translateY: cy },
    { rotate: angle },
  ];

  return (
    <Group>
      {indexes.map((index) => {
        const angle = angleOffset + (index / count) * Math.PI * 2;
        const transform = petalTransform(angle);
        return (
          <Group key={index}>
            {fillGradient ? (
              <Path path={path} transform={transform} opacity={fillOpacity}>
                <RadialGradient
                  c={vec(fillGradient.midRadius, 0)}
                  r={fillGradient.gradientRadius}
                  colors={[fillGradient.inner, fillGradient.outer]}
                />
              </Path>
            ) : null}
            {!fillGradient && fillColor ? (
              <Path
                path={path}
                transform={transform}
                color={fillColor}
                style="fill"
                opacity={fillOpacity}
              />
            ) : null}
            {strokeColor ? (
              <Path
                path={path}
                transform={transform}
                color={strokeColor}
                style="stroke"
                strokeWidth={strokeWidth}
                opacity={strokeOpacity}
              />
            ) : null}
            {ornaments?.strokes.map((ornament, oi) => (
              <Path
                key={`os-${oi}`}
                path={ornament}
                transform={transform}
                color={ornamentColor}
                style="stroke"
                strokeWidth={ornamentStrokeWidth}
                opacity={ornamentOpacity}
              />
            ))}
            {ornaments?.fills.map((ornament, oi) => (
              <Path
                key={`of-${oi}`}
                path={ornament}
                transform={transform}
                color={ornamentColor}
                style="fill"
                opacity={ornamentOpacity}
              />
            ))}
          </Group>
        );
      })}
    </Group>
  );
}