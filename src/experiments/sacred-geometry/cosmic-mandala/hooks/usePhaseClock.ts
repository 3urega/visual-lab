import { useEffect } from 'react';
import {
  cancelAnimation,
  Easing,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

export function usePhaseClock(speed: number, baseDurationMs: number) {
  const phase = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(phase);

    if (speed <= 0) {
      return;
    }

    const safeSpeed = Math.max(0.001, speed);
    const duration = baseDurationMs / safeSpeed;

    const current = phase.value % 1;
    phase.value = current < 0 ? current + 1 : current;

    phase.value = withRepeat(
      withTiming(1, { duration, easing: Easing.linear }),
      -1,
      false,
    );
  }, [speed, baseDurationMs, phase]);

  return phase;
}