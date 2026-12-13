import { BlurMask, Canvas, Circle, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { useEffect } from 'react';
import {
  Easing,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import type { FoundationPulseParams } from './types';

export function FoundationPulseComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<FoundationPulseParams>) {
  const phase = useSharedValue(0);

  useEffect(() => {
    phase.value = withRepeat(
      withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, [phase]);

  const cx = useDerivedValue(() => {
    const margin = parameters.radius + 24;
    const span = Math.max(0, width - margin * 2);
    return margin + phase.value * span * parameters.travel;
  });

  const cy = height * 0.5;
  const pulseRadius = useDerivedValue(
    () => parameters.radius * (0.85 + phase.value * 0.3),
  );
  const coreRadius = useDerivedValue(() => parameters.radius * 0.35);

  return (
    <Canvas style={{ flex: 1, width, height }}>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(width, height)}
          colors={['#06080f', '#0d1220', '#141b2e']}
        />
      </Rect>
      <Circle
        cx={cx}
        cy={cy}
        r={pulseRadius}
        color={parameters.color}
        opacity={0.95}
      >
        <BlurMask blur={parameters.glow} style="solid" />
      </Circle>
      <Circle cx={cx} cy={cy} r={coreRadius} color="#ffffff" opacity={0.35} />
    </Canvas>
  );
}