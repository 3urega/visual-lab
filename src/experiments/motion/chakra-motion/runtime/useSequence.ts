import { useCallback, useEffect, useRef } from 'react';
import {
  Easing,
  cancelAnimation,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import type { SequenceEndReason } from '../types';
import { clamp01 } from './timeline';

const FINISH_MS = 300;

type Options = {
  durationSec: number;
  clock: SharedValue<number>;
  resetClock: () => void;
  reducedMotion: boolean;
  onComplete?: (reason: SequenceEndReason) => void;
};

export type SequenceControls = {
  progress: SharedValue<number>;
  restart: () => void;
  finish: () => void;
};

export function useSequence({
  durationSec,
  clock,
  resetClock,
  reducedMotion,
  onComplete,
}: Options): SequenceControls {
  const progress = useSharedValue(0);
  const finishRamp = useSharedValue(0);
  const durationSv = useSharedValue(Math.max(0.001, durationSec));
  const completedSv = useSharedValue(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    durationSv.value = Math.max(0.001, durationSec);
  }, [durationSec, durationSv]);

  useEffect(() => {
    if (reducedMotion && onCompleteRef.current) {
      progress.value = 1;
      completedSv.value = true;
      onCompleteRef.current('reduced-motion');
    }
  }, [reducedMotion, progress, completedSv]);

  const fireComplete = useCallback((reason: SequenceEndReason) => {
    onCompleteRef.current?.(reason);
  }, []);

  useAnimatedReaction(
    () => ({
      linear: clock.value / durationSv.value,
      ramp: finishRamp.value,
    }),
    (state) => {
      'worklet';
      if (reducedMotion) {
        progress.value = 1;
        return;
      }
      progress.value = clamp01(Math.max(state.linear, state.ramp));
    },
    [reducedMotion],
  );

  useAnimatedReaction(
    () => progress.value,
    (value, previous) => {
      'worklet';
      if (reducedMotion || completedSv.value) {
        return;
      }
      if (value >= 1 && (previous === null || previous < 1)) {
        completedSv.value = true;
        scheduleOnRN(fireComplete, 'finished');
      }
    },
    [reducedMotion, fireComplete],
  );

  const restart = useCallback(() => {
    cancelAnimation(finishRamp);
    finishRamp.value = 0;
    completedSv.value = false;
    progress.value = 0;
    resetClock();
  }, [completedSv, finishRamp, progress, resetClock]);

  const finish = useCallback(() => {
    if (completedSv.value) {
      return;
    }
    cancelAnimation(finishRamp);
    const from = progress.value;
    finishRamp.value = from;
    finishRamp.value = withTiming(1, { duration: FINISH_MS, easing: Easing.out(Easing.cubic) }, () => {
      if (!completedSv.value) {
        completedSv.value = true;
        scheduleOnRN(fireComplete, 'skipped');
      }
    });
  }, [completedSv, finishRamp, fireComplete, progress]);

  useEffect(() => {
    return () => {
      cancelAnimation(finishRamp);
    };
  }, [finishRamp]);

  return { progress, restart, finish };
}