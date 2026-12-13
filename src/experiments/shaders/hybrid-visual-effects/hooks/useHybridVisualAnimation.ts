import type { Uniforms } from '@shopify/react-native-skia';
import {
  notifyChange,
  useClock,
} from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useAnimatedReaction, useSharedValue } from 'react-native-reanimated';

import { hexToRgb, type Rgb } from '../utils/hexToRgb';

export type HybridVisualAnimationInputs = {
  orbSize: number;
  speedSv: SharedValue<number>;
  energySv: SharedValue<number>;
  colorIntensitySv: SharedValue<number>;
  glowSv: SharedValue<number>;
  distortionSv: SharedValue<number>;
  particleDensitySv: SharedValue<number>;
  noiseScaleSv: SharedValue<number>;
  turbulenceSv: SharedValue<number>;
  fbmOctavesSv: SharedValue<number>;
  textureScaleSv: SharedValue<number>;
  textureContrastSv: SharedValue<number>;
  textureBlendSv: SharedValue<number>;
  textureMotionSv: SharedValue<number>;
  textureInfluenceSv: SharedValue<number>;
  proceduralInfluenceSv: SharedValue<number>;
  layerBlendSv: SharedValue<number>;
  surfaceDetailSv: SharedValue<number>;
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

export function useHybridVisualAnimation(
  inputs: HybridVisualAnimationInputs,
): SharedValue<Uniforms> {
  const {
    orbSize,
    speedSv,
    energySv,
    colorIntensitySv,
    glowSv,
    distortionSv,
    particleDensitySv,
    noiseScaleSv,
    turbulenceSv,
    fbmOctavesSv,
    textureScaleSv,
    textureContrastSv,
    textureBlendSv,
    textureMotionSv,
    textureInfluenceSv,
    proceduralInfluenceSv,
    layerBlendSv,
    surfaceDetailSv,
    color1Sv,
    color2Sv,
    color3Sv,
    color4Sv,
    running,
  } = inputs;

  const clock = useClock();
  const pausedTimeMs = useSharedValue<number | null>(null);

  const uniforms = useSharedValue<Uniforms>({
    iTime: 0,
    iResolution: [orbSize, orbSize],
    color1: [0.2, 0.1, 0.4],
    color2: [0.4, 0.2, 0.8],
    color3: [0.8, 0.2, 0.9],
    color4: [1, 1, 1],
    speed: 0.5,
    energyIntensity: 1,
    colorIntensity: 1,
    glow: 0.7,
    distortion: 0.4,
    particleDensity: 0.5,
    noiseScale: 1.2,
    turbulence: 0.45,
    fbmOctaves: 4,
    textureScale: 1.5,
    textureContrast: 0.6,
    textureBlend: 0.55,
    textureMotion: 0.35,
    textureInfluence: 0.55,
    proceduralInfluence: 0.65,
    layerBlend: 0.5,
    surfaceDetail: 0.5,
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
      energy: energySv.value,
      colorIntensity: colorIntensitySv.value,
      glow: glowSv.value,
      distortion: distortionSv.value,
      particleDensity: particleDensitySv.value,
      noiseScale: noiseScaleSv.value,
      turbulence: turbulenceSv.value,
      fbmOctaves: fbmOctavesSv.value,
      textureScale: textureScaleSv.value,
      textureContrast: textureContrastSv.value,
      textureBlend: textureBlendSv.value,
      textureMotion: textureMotionSv.value,
      textureInfluence: textureInfluenceSv.value,
      proceduralInfluence: proceduralInfluenceSv.value,
      layerBlend: layerBlendSv.value,
      surfaceDetail: surfaceDetailSv.value,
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
        iResolution: [orbSize, orbSize],
        color1: state.c1,
        color2: state.c2,
        color3: state.c3,
        color4: state.c4,
        speed: state.speed,
        energyIntensity: state.energy,
        colorIntensity: state.colorIntensity,
        glow: state.glow,
        distortion: state.distortion,
        particleDensity: state.particleDensity,
        noiseScale: state.noiseScale,
        turbulence: state.turbulence,
        fbmOctaves: state.fbmOctaves,
        textureScale: state.textureScale,
        textureContrast: state.textureContrast,
        textureBlend: state.textureBlend,
        textureMotion: state.textureMotion,
        textureInfluence: state.textureInfluence,
        proceduralInfluence: state.proceduralInfluence,
        layerBlend: state.layerBlend,
        surfaceDetail: state.surfaceDetail,
      };
      notifyChange(uniforms);
    },
    [
      running,
      orbSize,
      clock,
      speedSv,
      energySv,
      colorIntensitySv,
      glowSv,
      distortionSv,
      particleDensitySv,
      noiseScaleSv,
      turbulenceSv,
      fbmOctavesSv,
      textureScaleSv,
      textureContrastSv,
      textureBlendSv,
      textureMotionSv,
      textureInfluenceSv,
      proceduralInfluenceSv,
      layerBlendSv,
      surfaceDetailSv,
      color1Sv,
      color2Sv,
      color3Sv,
      color4Sv,
      pausedTimeMs,
    ],
  );

  return uniforms;
}