import { Blur, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import { auraGoldOpacity, auraMidOpacity, auraOuterOpacity } from '../chakraEnergyLighting';
import type { ArtworkLayout } from '../chakraArtworkLayout';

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
  const outerOpacity = useDerivedValue(() =>
    auraOuterOpacity(breath.value, auraIntensity),
  );
  const midOpacity = useDerivedValue(() => auraMidOpacity(breath.value, auraIntensity));
  const goldOpacity = useDerivedValue(() => auraGoldOpacity(breath.value, auraIntensity));

  const outerR = layout.size * 0.72;
  const midR = layout.size * 0.54;
  const innerR = layout.size * 0.38;
  const blurOuter = Math.max(8, bloomIntensity * 0.5);
  const blurMid = Math.max(6, bloomIntensity * 0.38);

  return (
    <Group>
      <Circle cx={layout.cx} cy={layout.cy} r={outerR} opacity={outerOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={outerR}
          colors={[primaryColor, '#5a0a1280', '#00000000']}
          positions={[0.08, 0.45, 1]}
        />
        <Blur blur={blurOuter} />
      </Circle>

      <Circle cx={layout.cx} cy={layout.cy} r={midR} opacity={midOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={midR}
          colors={['#ff5a3a90', primaryColor, '#00000000']}
          positions={[0, 0.4, 1]}
        />
        <Blur blur={blurMid} />
      </Circle>

      <Circle cx={layout.cx} cy={layout.cy} r={innerR} opacity={goldOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={innerR}
          colors={[goldColor, '#ffb04030', 'transparent']}
          positions={[0.05, 0.5, 1]}
        />
        <Blur blur={blurMid * 0.85} />
      </Circle>
    </Group>
  );
}