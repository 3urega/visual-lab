import { BlurMask, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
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

export function CentralCore({ cx, cy, baseRadius, palette, parameters, pulsePhase }: Props) {
  const coreR = useDerivedValue(() => {
    if (parameters.pulseSpeed <= 0) {
      return baseRadius * 0.05 * (0.7 + parameters.coreIntensity * 0.5);
    }
    const pulse = Math.sin(pulsePhase.value * Math.PI * 2);
    return baseRadius * (0.048 + 0.008 * pulse) * (0.7 + parameters.coreIntensity * 0.5);
  });

  const haloR = useDerivedValue(() => coreR.value * 2.2);
  const sparkR = useDerivedValue(() => coreR.value * 0.4);
  const haloBlur = Math.min(12, Math.max(4, parameters.glowIntensity * 0.55));

  return (
    <Group>
      <Circle
        cx={cx}
        cy={cy}
        r={haloR}
        color={palette.coreOuter}
        opacity={0.08 * parameters.coreIntensity}
      >
        <BlurMask blur={haloBlur} style="solid" />
      </Circle>
      <Circle cx={cx} cy={cy} r={coreR} opacity={0.65 + parameters.coreIntensity * 0.35}>
        <RadialGradient
          c={vec(cx, cy)}
          r={baseRadius * 0.08}
          colors={['#ffffff', palette.coreInner, palette.coreOuter]}
        />
      </Circle>
      <Circle
        cx={cx}
        cy={cy}
        r={sparkR}
        color="#ffffff"
        opacity={0.45 * parameters.coreIntensity}
      />
    </Group>
  );
}