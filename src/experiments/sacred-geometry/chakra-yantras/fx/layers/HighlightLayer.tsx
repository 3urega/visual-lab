import { Blur, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import { coreHotspotOpacity } from '../chakraEnergyLighting';
import type { ArtworkLayout, ChakraEnergyLayoutProfile } from '../chakraArtworkLayout';

type Props = {
  layout: ArtworkLayout;
  energyLayout: ChakraEnergyLayoutProfile;
  coreIntensity: number;
  centerBrightnessScale: number;
  bloomIntensity: number;
  goldColor: string;
  primaryColor: string;
  breath: SharedValue<number>;
  ringWave: SharedValue<number>;
  coreFlicker: SharedValue<number>;
};

export function HighlightLayer({
  layout,
  energyLayout,
  coreIntensity,
  centerBrightnessScale,
  bloomIntensity,
  goldColor,
  primaryColor,
  breath,
  ringWave,
  coreFlicker,
}: Props) {
  const half = layout.size / 2;
  const { ringRadius, petalHighlightRadius, petalHighlights } = energyLayout;
  const outerR = half * ringRadius.outer;
  const innerR = half * ringRadius.inner;
  const coreR = half * ringRadius.core;

  const ringGlowOuter = useDerivedValue(
    () => (0.25 + ringWave.value * 0.35) * coreIntensity,
  );
  const ringGlowInner = useDerivedValue(
    () => (0.2 + (1 - ringWave.value) * 0.32) * coreIntensity,
  );
  const ringLineOuter = useDerivedValue(
    () => (0.5 + ringWave.value * 0.4) * coreIntensity,
  );
  const ringLineInner = useDerivedValue(
    () => (0.42 + (1 - ringWave.value) * 0.38) * coreIntensity,
  );
  const coreHotspot = useDerivedValue(() =>
    coreHotspotOpacity(breath.value, coreIntensity, centerBrightnessScale),
  );
  const petalEmber = useDerivedValue(() => 0.22 + breath.value * 0.14);

  const blurRing = Math.max(3, bloomIntensity * 0.2);
  const blurCore = Math.max(4, bloomIntensity * 0.26);
  const sw = Math.max(1.5, layout.size * 0.005);

  return (
    <Group>
      <Circle cx={layout.cx} cy={layout.cy} r={outerR} opacity={ringGlowOuter}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={outerR * 1.08}
          colors={[`${goldColor}cc`, '#ff904030', '#00000000']}
          positions={[0.82, 0.92, 1]}
        />
        <Blur blur={blurRing * 1.4} />
      </Circle>
      <Circle cx={layout.cx} cy={layout.cy} r={innerR} opacity={ringGlowInner}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={innerR * 1.1}
          colors={['#ffe8b0bb', `${goldColor}55`, 'transparent']}
          positions={[0.75, 0.9, 1]}
        />
        <Blur blur={blurRing} />
      </Circle>

      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={outerR}
        style="stroke"
        strokeWidth={sw}
        color="#fff0c8"
        opacity={ringLineOuter}
      />
      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={innerR}
        style="stroke"
        strokeWidth={sw * 0.85}
        color={goldColor}
        opacity={ringLineInner}
      />

      {petalHighlights.map((c, i) => {
        const px = layout.cx + c.dx * half * petalHighlightRadius;
        const py = layout.cy + c.dy * half * petalHighlightRadius;
        return (
          <Group key={i}>
            <Circle cx={px} cy={py} r={layout.size * 0.1} opacity={petalEmber}>
              <RadialGradient
                c={vec(px, py)}
                r={layout.size * 0.1}
                colors={['#ff8a5088', `${primaryColor}44`, 'transparent']}
                positions={[0, 0.55, 1]}
              />
              <Blur blur={blurRing * 1.1} />
            </Circle>
            <Circle cx={px} cy={py} r={layout.size * 0.045} opacity={petalEmber}>
              <RadialGradient
                c={vec(px, py)}
                r={layout.size * 0.05}
                colors={['#ffd8a060', 'transparent']}
              />
            </Circle>
          </Group>
        );
      })}

      <Circle cx={layout.cx} cy={layout.cy} r={coreR * 0.35} opacity={coreHotspot}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={coreR * 0.4}
          colors={['#ffffff', '#fff0a0cc', '#ff8c0050', 'transparent']}
          positions={[0, 0.25, 0.55, 1]}
        />
        <Blur blur={blurCore * 0.5} />
      </Circle>
    </Group>
  );
}