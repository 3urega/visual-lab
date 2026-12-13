import type { Uniforms } from '@shopify/react-native-skia';
import {
  notifyChange,
  useClock,
} from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useAnimatedReaction, useSharedValue } from 'react-native-reanimated';

export type LabObservatoryAnimationInputs = {
  width: number;
  height: number;
  focalXSv: SharedValue<number>;
  focalYSv: SharedValue<number>;
  running: boolean;
};

export function useLabObservatoryAnimation({
  width,
  height,
  focalXSv,
  focalYSv,
  running,
}: LabObservatoryAnimationInputs): SharedValue<Uniforms> {
  const clock = useClock();
  const pausedTimeMs = useSharedValue<number | null>(null);

  const uniforms = useSharedValue<Uniforms>({
    iTime: 0,
    iResolution: [width, height],
    iFocal: [0.5, 0.42],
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
      fx: focalXSv.value,
      fy: focalYSv.value,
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
        iFocal: [state.fx, state.fy],
      };
      notifyChange(uniforms);
    },
    [running, width, height, clock, focalXSv, focalYSv, pausedTimeMs],
  );

  return uniforms;
}