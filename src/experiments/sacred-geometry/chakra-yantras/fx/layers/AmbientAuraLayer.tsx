import { Blur, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import type { ArtworkLayout } from '../muladharaArtworkLayout';

type Props = {
  layout: ArtworkLayout;
  auraIntensity: number;
  bloomIntensity: number;
  primaryColor: string;
  goldColor: string;
  breath: SharedValue<number>;
};

export function AmbientAuraLayer({
  layout,
  auraIntensity,
  bloomIntensity,
  primaryColor,
  goldColor,
  breath,
}: Props) {
  const outerOpacity = useDerivedValue(
    () => 0.22 * auraIntensity + breath.value * 0.08 * auraIntensity,
  );
  const goldOpacity = useDerivedValue(
    () => 0.14 * auraIntensity + breath.value * 0.05 * auraIntensity,
  );

  const outerR = layout.size * 0.62;
  const midR = layout.size * 0.48;
  const blur = Math.max(4, bloomIntensity * 0.35);

  return (
    <Group>
      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={outerR}
        opacity={outerOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={outerR}
          colors={[`${primaryColor}99`, `${primaryColor}00`]}
        />
        <Blur blur={blur * 1.2} />
      </Circle>
      <Circle cx={layout.cx} cy={layout.cy} r={midR} opacity={goldOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={midR}
          colors={[`${goldColor}66`, 'transparent']}
        />
        <Blur blur={blur} />
      </Circle>
    </Group>
  );
}