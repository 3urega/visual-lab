import type { Uniforms } from '@shopify/react-native-skia';
import { useClock } from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import type { ArtworkLayout } from '../fx/muladharaArtworkLayout';

type Options = {
  width: number;
  height: number;
  layout: ArtworkLayout;
  particleDensity: number;
  particleSpeed: number;
  overallAnimationSpeed: number;
  paused: boolean;
  breath: SharedValue<number>;
};

export function useMuladharaParticleUniforms({
  width,
  height,
  layout,
  particleDensity,
  particleSpeed,
  overallAnimationSpeed,
  paused,
  breath,
}: Options) {
  const clock = useClock();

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
    };
  });
}