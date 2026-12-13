import { Blur, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import {
  ENERGY_RING_RADIUS,
  PETAL_HIGHLIGHT_RADIUS,
  type ArtworkLayout,
} from '../muladharaArtworkLayout';

type Props = {
  layout: ArtworkLayout;
  coreIntensity: number;
  bloomIntensity: number;
  goldColor: string;
  primaryColor: string;
  breath: SharedValue<number>;
  ringWave: SharedValue<number>;
  coreFlicker: SharedValue<number>;
};

const CARDINALS = [
  { dx: 0, dy: -1 },
  { dx: 1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
] as const;

export function HighlightLayer({
  layout,
  coreIntensity,
  bloomIntensity,
  goldColor,
  primaryColor,
  breath,
  ringWave,
  coreFlicker,
}: Props) {
  const half = layout.size / 2;
  const outerR = half * ENERGY_RING_RADIUS.outer;
  const innerR = half * ENERGY_RING_RADIUS.inner;
  const coreR = half * ENERGY_RING_RADIUS.core;

  const outerStrokeOpacity = useDerivedValue(
    () => (0.35 + ringWave.value * 0.45) * coreIntensity,
  );
  const innerStrokeOpacity = useDerivedValue(
    () => (0.28 + (1 - ringWave.value) * 0.4) * coreIntensity,
  );
  const coreGlowOpacity = useDerivedValue(
    () => (0.45 + breath.value * 0.35 + coreFlicker.value * 0.25) * coreIntensity,
  );

  const petalOpacity = useDerivedValue(() => 0.12 + breath.value * 0.1);
  const coreHotspotOpacity = useDerivedValue(
    () => 0.35 * coreIntensity + coreFlicker.value * 0.4,
  );
  const blurCore = Math.max(2, bloomIntensity * 0.22);
  const blurPetal = Math.max(2, bloomIntensity * 0.12);

  return (
    <Group>
      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={coreR * 2.8}
        opacity={coreGlowOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={coreR * 2.8}
          colors={[`${goldColor}aa`, `${primaryColor}22`, 'transparent']}
        />
        <Blur blur={blurCore} />
      </Circle>

      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={outerR}
        style="stroke"
        strokeWidth={Math.max(1, layout.size * 0.004)}
        color={goldColor}
        opacity={outerStrokeOpacity}
      />
      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={innerR}
        style="stroke"
        strokeWidth={Math.max(1, layout.size * 0.003)}
        color={goldColor}
        opacity={innerStrokeOpacity}
      />

      {CARDINALS.map((c, i) => {
        const px = layout.cx + c.dx * half * PETAL_HIGHLIGHT_RADIUS;
        const py = layout.cy + c.dy * half * PETAL_HIGHLIGHT_RADIUS;
        return (
          <Circle key={i} cx={px} cy={py} r={layout.size * 0.07} opacity={petalOpacity}>
            <RadialGradient
              c={vec(px, py)}
              r={layout.size * 0.07}
              colors={[`${primaryColor}55`, 'transparent']}
            />
            <Blur blur={blurPetal} />
          </Circle>
        );
      })}

      <Circle
        cx={layout.cx}
        cy={layout.cy}
        r={coreR * 0.85}
        opacity={coreHotspotOpacity}>
        <RadialGradient
          c={vec(layout.cx, layout.cy)}
          r={coreR}
          colors={['#fff4d088', `${goldColor}44`, 'transparent']}
        />
        <Blur blur={blurCore * 0.65} />
      </Circle>
    </Group>
  );
}