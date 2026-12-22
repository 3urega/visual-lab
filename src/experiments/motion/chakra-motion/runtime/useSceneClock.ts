import { useCallback, useEffect } from 'react';
import { useFrameCallback, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { scheduleOnUI } from 'react-native-worklets';

function resetClockWorklet(
  clock: SharedValue<number>,
  lastTimestamp: SharedValue<number | null>,
) {
  'worklet';
  clock.value = 0;
  lastTimestamp.value = null;
}

const MAX_DT_MS = 50;

type Options = {
  running: boolean;
  speed: SharedValue<number>;
};

export type SceneClock = {
  clock: SharedValue<number>;
  reset: () => void;
};

export function useSceneClock({ running, speed }: Options): SceneClock {
  const clock = useSharedValue(0);
  const lastTimestamp = useSharedValue<number | null>(null);
  const runningSv = useSharedValue(running ? 1 : 0);

  const frameCallback = useFrameCallback((info) => {
    'worklet';
    if (runningSv.value === 0) {
      return;
    }
    const now = info.timestamp;
    if (lastTimestamp.value === null) {
      lastTimestamp.value = now;
      return;
    }
    const dt = Math.min(now - lastTimestamp.value, MAX_DT_MS);
    lastTimestamp.value = now;
    clock.value += (dt / 1000) * speed.value;
  });

  useEffect(() => {
    runningSv.value = running ? 1 : 0;
    if (running) {
      frameCallback.setActive(true);
    } else {
      frameCallback.setActive(false);
    }
    return () => {
      frameCallback.setActive(false);
    };
  }, [running, frameCallback, runningSv]);

  const reset = useCallback(() => {
    scheduleOnUI(resetClockWorklet, clock, lastTimestamp);
  }, [clock, lastTimestamp]);

  return { clock, reset };
}