import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import type { ChakraMotionProfile } from '../profiles/types';

type Props = {
  width: number;
  height: number;
  clock: SharedValue<number>;
  progress: SharedValue<number>;
  profile: ChakraMotionProfile;
};

export function RuntimeProbeScene({ width, height, clock, progress, profile }: Props) {
  const cx = width / 2;
  const cy = height / 2;
  const orbitR = Math.min(width, height) * 0.28;

  const orbitAngle = useDerivedValue(() => clock.value * Math.PI * 0.45);

  const probeX = useDerivedValue(() => cx + Math.cos(orbitAngle.value) * orbitR);
  const probeY = useDerivedValue(() => cy + Math.sin(orbitAngle.value) * orbitR * 0.72);

  const trackR = orbitR * 1.12;

  const progressMarkerX = useDerivedValue(() => {
    const p = Math.min(1, Math.max(0, progress.value));
    const angle = -Math.PI / 2 + p * Math.PI * 2;
    return cx + Math.cos(angle) * trackR;
  });

  const progressMarkerY = useDerivedValue(() => {
    const p = Math.min(1, Math.max(0, progress.value));
    const angle = -Math.PI / 2 + p * Math.PI * 2;
    return cy + Math.sin(angle) * trackR;
  });

  const pulseR = useDerivedValue(() => {
    const pulse = profile.pulse;
    const phase =
      (Math.sin((clock.value / pulse.periodS) * Math.PI * 2) + 1) * 0.5 * pulse.depth;
    return orbitR * 0.22 * (0.65 + phase);
  });

  const { deep, bright, highlight, background } = profile.palette;

  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <Canvas style={{ width, height, backgroundColor: background[1] }}>
      <Circle cx={cx} cy={cy} r={orbitR * 1.2} color={background[0]} opacity={0.55} />
      <Circle
        cx={cx}
        cy={cy}
        r={trackR}
        style="stroke"
        strokeWidth={3}
        color={bright}
        opacity={0.35}
      />
      <Circle cx={progressMarkerX} cy={progressMarkerY} r={5} color={bright} opacity={0.95} />
      <Group>
        <Circle cx={cx} cy={cy} r={pulseR} color={deep} opacity={0.35} />
        <Circle cx={probeX} cy={probeY} r={8} color={highlight} opacity={0.95} />
        <Circle cx={probeX} cy={probeY} r={14} color={bright} opacity={0.35} />
      </Group>
    </Canvas>
  );
}