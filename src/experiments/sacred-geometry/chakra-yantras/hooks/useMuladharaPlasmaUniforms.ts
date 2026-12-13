import type { Uniforms } from '@shopify/react-native-skia';
import { useClock } from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import { useDerivedValue } from 'react-native-reanimated';

import { parseHexColorRgb } from '../fx/parseHexColor';
import type { ArtworkLayout } from '../fx/chakraArtworkLayout';

type Options = {
  width: number;
  height: number;
  layout: ArtworkLayout;
  primaryColor: string;
  goldColor: string;
  plasmaIntensity: number;
  plasmaSpeed: number;
  overallAnimationSpeed: number;
  paused: boolean;
};

export function useMuladharaPlasmaUniforms({
  width,
  height,
  layout,
  primaryColor,
  goldColor,
  plasmaIntensity,
  plasmaSpeed,
  overallAnimationSpeed,
  paused,
}: Options) {
  const clock = useClock();
  const deep = parseHexColorRgb(primaryColor);
  const bright = parseHexColorRgb(goldColor);
  const mid: [number, number, number] = [
    (deep[0] + bright[0] * 0.45) / 1.45,
    (deep[1] + bright[1] * 0.45) / 1.45,
    (deep[2] + bright[2] * 0.45) / 1.45,
  ];

  return useDerivedValue((): Uniforms => {
    'worklet';
    const t = paused ? 0 : clock.value / 1000;
    const speed = plasmaSpeed * (0.14 + overallAnimationSpeed * 0.32);
    return {
      iTime: t,
      iResolution: [width, height],
      iCenter: [layout.cx, layout.cy],
      iArtRadius: layout.size * 0.5,
      iIntensity: plasmaIntensity,
      iSpeed: speed,
      iTurbulence: 0.55 + plasmaIntensity * 0.35,
      iColorDeep: deep,
      iColorMid: mid,
      iColorBright: bright,
    };
  });
}