import type { Uniforms } from '@shopify/react-native-skia';
import {
  notifyChange,
  useClock,
} from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useAnimatedReaction, useSharedValue } from 'react-native-reanimated';

import { hexToRgb, type Rgb } from '../utils/hexToRgb';

export type AuroraFieldsAnimationInputs = {
  width: number;
  height: number;
  speedSv: SharedValue<number>;
  intensitySv: SharedValue<number>;
  layersSv: SharedValue<number>;
  wavinessSv: SharedValue<number>;
  turbulenceSv: SharedValue<number>;
  glowSv: SharedValue<number>;
  heightSv: SharedValue<number>;
  viewOffsetSv: SharedValue<number>;
  color1Sv: SharedValue<Rgb>;
  color2Sv: SharedValue<Rgb>;
  color3Sv: SharedValue<Rgb>;
  color4Sv: SharedValue<Rgb>;
  running: boolean;
};

export function syncPaletteToShared(
  c1: string,
  c2: string,
  c3: string,
  c4: string,
  color1Sv: SharedValue<Rgb>,
  color2Sv: SharedValue<Rgb>,
  color3Sv: SharedValue<Rgb>,
  color4Sv: SharedValue<Rgb>,
) {
  color1Sv.value = hexToRgb(c1);
  color2Sv.value = hexToRgb(c2);
  color3Sv.value = hexToRgb(c3);
  color4Sv.value = hexToRgb(c4);
}

export function useAuroraFieldsAnimation({
  width,
  height,
  speedSv,
  intensitySv,
  layersSv,
  wavinessSv,
  turbulenceSv,
  glowSv,
  heightSv,
  viewOffsetSv,
  color1Sv,
  color2Sv,
  color3Sv,
  color4Sv,
  running,
}: AuroraFieldsAnimationInputs): SharedValue<Uniforms> {
  const clock = useClock();
  const pausedTimeMs = useSharedValue<number | null>(null);

  const uniforms = useSharedValue<Uniforms>({
    iTime: 0,
    iResolution: [width, height],
    color1: [0, 1, 0.6],
    color2: [0, 0.5, 1],
    color3: [0.5, 0, 1],
    color4: [1, 1, 1],
    speed: 0.5,
    intensity: 1,
    layers: 7,
    waviness: 0.65,
    turbulence: 0.45,
    glow: 0.55,
    height: 0.75,
    viewOffset: 0,
  });

  useAnimatedReaction(
    () => running,
    (isRunning, wasRunning) => {
      if (!isRunning && wasRunning) {
        pausedTimeMs.value = clock.value;
      }
      if (isRunning && !wasRunning) {
        pausedTimeMs.value = null;
      }
    },
    [running],
  );

  useAnimatedReaction(
    () => ({
      clockMs: clock.value,
      speed: speedSv.value,
      intensity: intensitySv.value,
      layers: layersSv.value,
      waviness: wavinessSv.value,
      turbulence: turbulenceSv.value,
      glow: glowSv.value,
      height: heightSv.value,
      viewOffset: viewOffsetSv.value,
      c1: color1Sv.value,
      c2: color2Sv.value,
      c3: color3Sv.value,
      c4: color4Sv.value,
      frozenMs: pausedTimeMs.value,
    }),
    (state) => {
      'worklet';
      const ms =
        running || state.frozenMs === null ? state.clockMs : state.frozenMs;
      const iTime = ms / 1000;
      uniforms.value = {
        iTime,
        iResolution: [width, height],
        color1: state.c1,
        color2: state.c2,
        color3: state.c3,
        color4: state.c4,
        speed: state.speed,
        intensity: state.intensity,
        layers: state.layers,
        waviness: state.waviness,
        turbulence: state.turbulence,
        glow: state.glow,
        height: state.height,
        viewOffset: state.viewOffset,
      };
      notifyChange(uniforms);
    },
    [
      running,
      width,
      height,
      clock,
      speedSv,
      intensitySv,
      layersSv,
      wavinessSv,
      turbulenceSv,
      glowSv,
      heightSv,
      viewOffsetSv,
      color1Sv,
      color2Sv,
      color3Sv,
      color4Sv,
      pausedTimeMs,
    ],
  );

  return uniforms;
}