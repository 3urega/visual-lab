import { BlurMask, Circle, Group, vec } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import type { CosmicPalette } from '../palettes';
import type { CosmicMandalaParams } from '../types';

type Props = {
  cx: number;
  cy: number;
  baseRadius: number;
  palette: CosmicPalette;
  parameters: CosmicMandalaParams;
  pulsePhase: SharedValue<number>;
};

export function AtmosphericGlow({ cx, cy, baseRadius, palette, parameters, pulsePhase }: Props) {
  const breath = useDerivedValue(
    () => 0.11 + 0.05 * Math.sin(pulsePhase.value * Math.PI * 2),
  );

  const ambientBlur = Math.min(22, parameters.glowIntensity * 0.85);

  return (
    <Group opacity={breath}>
      <BlurMask blur={ambientBlur} style="solid" />
      <Circle cx={cx} cy={cy} r={baseRadius * 1.12} color={palette.glow} opacity={0.05} />
      <Circle cx={cx} cy={cy} r={baseRadius * 0.72} color={palette.secondary} opacity={0.035} />
    </Group>
  );
}