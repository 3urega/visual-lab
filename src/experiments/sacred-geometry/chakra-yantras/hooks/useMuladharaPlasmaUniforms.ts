import type { Uniforms } from '@shopify/react-native-skia';
import { useClock } from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import type { ArtworkLayout } from '../fx/muladharaArtworkLayout';

type Options = {
  width: number;
  height: number;
  layout: ArtworkLayout;
  plasmaIntensity: number;
  plasmaSpeed: number;
  overallAnimationSpeed: number;
  paused: boolean;
  breath: SharedValue<number>;
};

export function useMuladharaPlasmaUniforms({
  width,
  height,
  layout,
  plasmaIntensity,
  plasmaSpeed,
  overallAnimationSpeed,
  paused,
  breath,
}: Options) {
  const clock = useClock();

  return useDerivedValue((): Uniforms => {
    'worklet';
    const t = paused ? 0 : clock.value / 1000;
    const speed =
      plasmaSpeed * (0.35 + overallAnimationSpeed * 0.65) * (0.85 + breath.value * 0.25);
    return {
      iTime: t,
      iResolution: [width, height],
      iCenter: [layout.cx, layout.cy],
      iArtRadius: layout.size * 0.5,
      iIntensity: plasmaIntensity,
      iSpeed: speed,
      iTurbulence: 0.55 + plasmaIntensity * 0.35,
    };
  });
}