import type { Uniforms } from '@shopify/react-native-skia';
import { useClock } from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import { parseHexColorRgb } from '../fx/parseHexColor';
import type { ArtworkLayout } from '../fx/chakraArtworkLayout';

type Options = {
  width: number;
  height: number;
  layout: ArtworkLayout;
  primaryColor: string;
  goldColor: string;
  particleDensity: number;
  particleSpeed: number;
  overallAnimationSpeed: number;
  paused: boolean;
  breath: SharedValue<number>;
  particleVisibilityScale: number;
};

export function useMuladharaParticleUniforms({
  width,
  height,
  layout,
  primaryColor,
  goldColor,
  particleDensity,
  particleSpeed,
  overallAnimationSpeed,
  paused,
  breath,
  particleVisibilityScale,
}: Options) {
  const clock = useClock();
  const deep = parseHexColorRgb(primaryColor);
  const bright = parseHexColorRgb(goldColor);
  const mid: [number, number, number] = [
    (deep[0] + bright[0] * 0.5) / 1.5,
    (deep[1] + bright[1] * 0.5) / 1.5,
    (deep[2] + bright[2] * 0.5) / 1.5,
  ];

  return useDerivedValue((): Uniforms => {
    'worklet';
    const t = paused ? 0 : clock.value / 1000;
    const speed =
      particleSpeed * (0.18 + overallAnimationSpeed * 0.42) * (0.88 + breath.value * 0.12);
    return {
      iTime: t,
      iResolution: [width, height],
      iCenter: [layout.cx, layout.cy],
      iArtRadius: layout.size * 0.5,
      iDensity: particleDensity,
      iSpeed: speed,
      iBreath: breath.value,
      iVisibility: particleVisibilityScale,
      iColorDeep: deep,
      iColorMid: mid,
      iColorBright: bright,
    };
  });
}