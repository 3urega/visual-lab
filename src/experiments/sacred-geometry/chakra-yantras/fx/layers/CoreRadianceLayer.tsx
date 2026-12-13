import { Blur, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import {
  coreRadianceOuterPulse,
  coreVolumetricOpacity,
} from '../chakraEnergyLighting';
import type { ArtworkLayout } from '../chakraArtworkLayout';

type Props = {
  layout: ArtworkLayout;
  ringRadius: { outer: number; inner: number; core: number };
  coreIntensity: number;
  centerBrightnessScale: number;
  bloomIntensity: number;
  auraIntensity: number;
  primaryColor: string;
  goldColor: string;
  breath: SharedValue<number>;
};

/** Luz volumétrica bajo el símbolo (antes del PNG nítido). */
export function CoreRadianceLayer({
  layout,
  ringRadius,
  coreIntensity,
  centerBrightnessScale,
  bloomIntensity,
  auraIntensity,
  primaryColor,
  goldColor,
  breath,
}: Props) {
  const half = layout.size / 2;
  const coreR = half * ringRadius.core;

  const coreGlow = useDerivedValue(() =>
    coreVolumetricOpacity(breath.value, coreIntensity, centerBrightnessScale),
  );
  const outerPulse = useDerivedValue(() =>
    coreRadianceOuterPulse(breath.value, auraIntensity),
  );

  const blurTight = Math.max(6, bloomIntensity * 0.28);
  const blurWide = Math.max(10, bloomIntensity * 0.55);

  return (
    <Group>
      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={layout.size * 0.52}
        opacity={outerPulse}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={layout.size * 0.52}
          colors={[primaryColor, '#8b101800']}
          positions={[0.15, 1]}
        />
        <Blur blur={blurWide} />
      </Circle>

      <Circle cx={layout.cx} cy={layout.cy} r={coreR * 5} opacity={coreGlow}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={coreR * 5}
          colors={['#fff0c840', goldColor, '#ff3d2a18', '#00000000']}
          positions={[0, 0.22, 0.55, 1]}
        />
        <Blur blur={blurWide * 0.9} />
      </Circle>

      <Circle cx={layout.cx} cy={layout.cy} r={coreR * 2.2} opacity={coreGlow}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={coreR * 2.2}
          colors={['#fff8e8a0', '#ffd08070', '#00000000']}
          positions={[0, 0.35, 1]}
        />
        <Blur blur={blurTight} />
      </Circle>
    </Group>
  );
}