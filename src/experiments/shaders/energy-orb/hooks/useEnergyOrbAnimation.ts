import type { Uniforms } from '@shopify/react-native-skia';
import {
  notifyChange,
  useClock,
} from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import {
  useAnimatedReaction,
  useFrameCallback,
  useSharedValue,
} from 'react-native-reanimated';

import { hexToRgb, type Rgb } from '../utils/hexToRgb';

const PULSE_DECAY = 0.88;

function expandPalette(c1: string, c2: string, c3: string) {
  const rgb = [hexToRgb(c1), hexToRgb(c2), hexToRgb(c3)];
  return {
    count: 3,
    rgb: [rgb[0]!, rgb[1]!, rgb[2]!, rgb[2]!, rgb[2]!] as Rgb[],
  };
}

export type EnergyOrbAnimationInputs = {
  orbSize: number;
  speedSv: SharedValue<number>;
  wobbleSv: SharedValue<number>;
  intensitySv: SharedValue<number>;
  noiseScaleSv: SharedValue<number>;
  innerRadiusSv: SharedValue<number>;
  glowSv: SharedValue<number>;
  breathingSv: SharedValue<number>;
  color1Sv: SharedValue<Rgb>;
  color2Sv: SharedValue<Rgb>;
  color3Sv: SharedValue<Rgb>;
  pulseSv: SharedValue<number>;
  interiorFillSv: SharedValue<number>;
  interiorModeSv: SharedValue<number>;
  nebulaScaleSv: SharedValue<number>;
  nebulaTurbulenceSv: SharedValue<number>;
  interiorMotionSv: SharedValue<number>;
  solarGranulationSv: SharedValue<number>;
  solarFlareIntensitySv: SharedValue<number>;
  solarCoronaBoostSv: SharedValue<number>;
  running: boolean;
};

export function syncPaletteToShared(
  c1: string,
  c2: string,
  c3: string,
  color1Sv: SharedValue<Rgb>,
  color2Sv: SharedValue<Rgb>,
  color3Sv: SharedValue<Rgb>,
) {
  const pack = expandPalette(c1, c2, c3);
  color1Sv.value = pack.rgb[0]!;
  color2Sv.value = pack.rgb[1]!;
  color3Sv.value = pack.rgb[2]!;
}

export function useEnergyOrbAnimation({
  orbSize,
  speedSv,
  wobbleSv,
  intensitySv,
  noiseScaleSv,
  innerRadiusSv,
  glowSv,
  breathingSv,
  color1Sv,
  color2Sv,
  color3Sv,
  pulseSv,
  interiorFillSv,
  interiorModeSv,
  nebulaScaleSv,
  nebulaTurbulenceSv,
  interiorMotionSv,
  solarGranulationSv,
  solarFlareIntensitySv,
  solarCoronaBoostSv,
  running,
}: EnergyOrbAnimationInputs): SharedValue<Uniforms> {
  const clock = useClock();
  const pausedTimeMs = useSharedValue<number | null>(null);

  const uniforms = useSharedValue<Uniforms>({
    iTime: 0,
    iResolution: [orbSize, orbSize],
    color1: [0, 1, 0.6],
    color2: [0, 0.25, 1],
    color3: [0.5, 0, 1],
    color4: [0.5, 0, 1],
    color5: [0.5, 0, 1],
    colorCount: 3,
    noiseScale: 0.85,
    innerRadius: 0.6,
    intensity: 0.4,
    noiseSpeed: 0.5,
    glowIntensity: 0.7,
    breathingIntensity: 0.5,
    pulseBoost: 0,
    interiorFill: 0,
    interiorMode: 0,
    nebulaScale: 1,
    nebulaTurbulence: 0,
    interiorMotion: 0.35,
    solarGranulation: 0,
    solarFlareIntensity: 0,
    solarCoronaBoost: 0,
  });

  useFrameCallback(() => {
    if (pulseSv.value > 0.001) {
      pulseSv.value *= PULSE_DECAY;
    } else {
      pulseSv.value = 0;
    }
  }, true);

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
      wobble: wobbleSv.value,
      intensity: intensitySv.value,
      noiseScale: noiseScaleSv.value,
      innerRadius: innerRadiusSv.value,
      glow: glowSv.value,
      breathing: breathingSv.value,
      c1: color1Sv.value,
      c2: color2Sv.value,
      c3: color3Sv.value,
      pulse: pulseSv.value,
      interiorFill: interiorFillSv.value,
      interiorMode: interiorModeSv.value,
      nebulaScale: nebulaScaleSv.value,
      nebulaTurbulence: nebulaTurbulenceSv.value,
      interiorMotion: interiorMotionSv.value,
      solarGranulation: solarGranulationSv.value,
      solarFlareIntensity: solarFlareIntensitySv.value,
      solarCoronaBoost: solarCoronaBoostSv.value,
      frozenMs: pausedTimeMs.value,
    }),
    (state) => {
      'worklet';
      const ms =
        running || state.frozenMs === null ? state.clockMs : state.frozenMs;
      const iTime = (ms / 1000) * state.speed;
      const c3 = state.c3;
      uniforms.value = {
        iTime,
        iResolution: [orbSize, orbSize],
        color1: state.c1,
        color2: state.c2,
        color3: c3,
        color4: c3,
        color5: c3,
        colorCount: 3,
        noiseScale: state.noiseScale,
        innerRadius: state.innerRadius,
        intensity: state.intensity,
        noiseSpeed: state.wobble,
        glowIntensity: state.glow,
        breathingIntensity: state.breathing,
        pulseBoost: state.pulse,
        interiorFill: state.interiorFill,
        interiorMode: state.interiorMode,
        nebulaScale: state.nebulaScale,
        nebulaTurbulence: state.nebulaTurbulence,
        interiorMotion: state.interiorMotion,
        solarGranulation: state.solarGranulation,
        solarFlareIntensity: state.solarFlareIntensity,
        solarCoronaBoost: state.solarCoronaBoost,
      };
      notifyChange(uniforms);
    },
    [
      running,
      orbSize,
      clock,
      speedSv,
      wobbleSv,
      intensitySv,
      noiseScaleSv,
      innerRadiusSv,
      glowSv,
      breathingSv,
      color1Sv,
      color2Sv,
      color3Sv,
      pulseSv,
      interiorFillSv,
      interiorModeSv,
      nebulaScaleSv,
      nebulaTurbulenceSv,
      interiorMotionSv,
      solarGranulationSv,
      solarFlareIntensitySv,
      solarCoronaBoostSv,
      pausedTimeMs,
    ],
  );

  return uniforms;
}