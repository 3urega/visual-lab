import {
  BlurMask,
  Canvas,
  Circle,
  Group,
  Line,
  LinearGradient,
  Rect,
  vec,
} from '@shopify/react-native-skia';
import { useEffect, useMemo } from 'react';
import {
  Easing,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import type { MandalaRotationParams } from './types';

export function MandalaRotationComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<MandalaRotationParams>) {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const rotation = useSharedValue(0);

  useEffect(() => {
    const duration = 6000 + (1 - parameters.rotationSpeed) * 18000;
    rotation.value = 0;
    rotation.value = withRepeat(
      withTiming(Math.PI * 2, { duration, easing: Easing.linear }),
      -1,
      false,
    );
  }, [parameters.rotationSpeed, rotation]);

  const transform = useDerivedValue(() => [{ rotate: rotation.value }]);

  const segmentIndexes = useMemo(
    () => Array.from({ length: parameters.segments }, (_, index) => index),
    [parameters.segments],
  );

  const midRadius = (parameters.innerRadius + parameters.outerRadius) * 0.5;

  return (
    <Canvas style={{ flex: 1, width, height }}>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(width, height)}
          colors={['#06080f', '#0d1220', '#141b2e']}
        />
      </Rect>

      <Group origin={vec(cx, cy)} transform={transform}>
        <Group>
          <BlurMask blur={parameters.glow} style="solid" />
          {segmentIndexes.map((index) => {
            const angle = (index / parameters.segments) * Math.PI * 2;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            return (
              <Line
                key={`spoke-${index}`}
                p1={vec(cx + cos * parameters.innerRadius, cy + sin * parameters.innerRadius)}
                p2={vec(cx + cos * parameters.outerRadius, cy + sin * parameters.outerRadius)}
                color={parameters.color}
                style="stroke"
                strokeWidth={parameters.strokeWidth}
                strokeCap="round"
              />
            );
          })}
          <Circle
            cx={cx}
            cy={cy}
            r={parameters.outerRadius}
            color={parameters.color}
            style="stroke"
            strokeWidth={parameters.strokeWidth * 0.75}
          />
          <Circle
            cx={cx}
            cy={cy}
            r={parameters.innerRadius}
            color={parameters.accentColor}
            style="stroke"
            strokeWidth={parameters.strokeWidth}
          />
          <Circle
            cx={cx}
            cy={cy}
            r={midRadius}
            color={parameters.accentColor}
            style="stroke"
            strokeWidth={parameters.strokeWidth * 0.5}
            opacity={0.55}
          />
        </Group>
      </Group>

      <Circle cx={cx} cy={cy} r={parameters.innerRadius * 0.35} color={parameters.accentColor} opacity={0.25}>
        <BlurMask blur={parameters.glow * 0.6} style="solid" />
      </Circle>
    </Canvas>
  );
}