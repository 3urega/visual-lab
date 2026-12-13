import { Circle, Group, Path, vec } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import type { CosmicPalette } from '../palettes';
import type { CosmicMandalaParams } from '../types';
import { buildArcPath } from '../utils/buildArcPath';

type Props = {
  cx: number;
  cy: number;
  baseRadius: number;
  palette: CosmicPalette;
  parameters: CosmicMandalaParams;
  rotationPhase: SharedValue<number>;
};

function OrnamentalBand({
  cx,
  cy,
  radius,
  segmentCount,
  color,
  accent,
  strokeOpacity,
  direction,
  speedFactor,
  rotationPhase,
  strokeWidth,
}: {
  cx: number;
  cy: number;
  radius: number;
  segmentCount: number;
  color: string;
  accent: string;
  strokeOpacity: number;
  direction: number;
  speedFactor: number;
  rotationPhase: SharedValue<number>;
  strokeWidth: number;
}) {
  const transform = useDerivedValue(() => [
    { rotate: rotationPhase.value * Math.PI * 2 * direction * speedFactor },
  ]);

  const marks = useMemo(
    () => Array.from({ length: segmentCount }, (_, markIndex) => markIndex),
    [segmentCount],
  );

  const sweep = (Math.PI * 2) / segmentCount / 2.8;

  return (
    <Group origin={vec(cx, cy)} transform={transform}>
      <Circle
        cx={cx}
        cy={cy}
        r={radius}
        color={color}
        style="stroke"
        strokeWidth={0.65}
        opacity={strokeOpacity * 0.55}
      />
      {marks.map((markIndex) => {
        const start = (markIndex / segmentCount) * Math.PI * 2;
        const arc = buildArcPath(radius, start + sweep * 0.3, sweep, cx, cy);
        return (
          <Path
            key={markIndex}
            path={arc}
            color={accent}
            style="stroke"
            strokeWidth={strokeWidth}
            opacity={strokeOpacity}
          />
        );
      })}
    </Group>
  );
}

export function RotatingRings({
  cx,
  cy,
  baseRadius,
  palette,
  parameters,
  rotationPhase,
}: Props) {
  const ringIndexes = useMemo(
    () => Array.from({ length: parameters.ringCount }, (_, index) => index),
    [parameters.ringCount],
  );

  const ringSpan = Math.max(1, parameters.ringCount - 1);
  const segmentCount = Math.max(12, parameters.symmetry);

  return (
    <Group>
      {ringIndexes.map((index) => {
        const radius = baseRadius * (0.34 + index * (0.5 / ringSpan));
        const direction = index % 2 === 0 ? 1 : -1;
        const speedFactor = 0.12 + index * 0.07;
        const opacity = 0.18 + (index / ringSpan) * 0.22;
        return (
          <OrnamentalBand
            key={`band-${index}`}
            cx={cx}
            cy={cy}
            radius={radius}
            segmentCount={segmentCount}
            color={palette.ring}
            accent={palette.accent}
            strokeOpacity={opacity}
            direction={direction}
            speedFactor={speedFactor}
            rotationPhase={rotationPhase}
            strokeWidth={1 + index * 0.1}
          />
        );
      })}
    </Group>
  );
}