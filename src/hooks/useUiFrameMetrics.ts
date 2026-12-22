import { useEffect, useId, useState } from 'react';
import { useFrameCallback } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import {
  computeFrameMetrics,
  emptyFrameMetrics,
  METRICS_PUBLISH_INTERVAL_MS,
  UI_SLOW_FRAME_MS,
  type FrameMetrics,
} from './frameMetricsUtils';

const MAX_SAMPLES = 120;

type UiMetricsState = {
  samples: number[];
  slowFrames: number;
  lastMs: number | null;
  lastPublish: number;
};

const uiMetricsStates: Record<string, UiMetricsState> = {};

function getState(key: string): UiMetricsState {
  'worklet';
  if (!uiMetricsStates[key]) {
    uiMetricsStates[key] = { samples: [], slowFrames: 0, lastMs: null, lastPublish: 0 };
  }
  return uiMetricsStates[key]!;
}

export function useUiFrameMetrics(active: boolean): FrameMetrics {
  const [metrics, setMetrics] = useState<FrameMetrics>(emptyFrameMetrics);
  const stateKey = useId();

  const frameCallback = useFrameCallback(
    (info) => {
      'worklet';
      if (!active) {
        return;
      }

      const state = getState(stateKey);
      const now = info.timestamp;

      if (state.lastMs !== null) {
        const delta = now - state.lastMs;
        state.samples.push(delta);
        if (state.samples.length > MAX_SAMPLES) {
          state.samples.shift();
        }
        if (delta > UI_SLOW_FRAME_MS) {
          state.slowFrames += 1;
        }

        if (
          state.samples.length >= 10 &&
          now - state.lastPublish >= METRICS_PUBLISH_INTERVAL_MS
        ) {
          state.lastPublish = now;
          const next = computeFrameMetrics(
            state.samples,
            state.slowFrames,
            UI_SLOW_FRAME_MS,
          );
          scheduleOnRN(setMetrics, next);
        }
      }
      state.lastMs = now;
    },
    active,
  );

  useEffect(() => {
    if (!active) {
      delete uiMetricsStates[stateKey];
      setMetrics(emptyFrameMetrics);
      frameCallback.setActive(false);
      return;
    }

    const state = getState(stateKey);
    state.samples = [];
    state.slowFrames = 0;
    state.lastMs = null;
    state.lastPublish = 0;

    frameCallback.setActive(true);
    return () => {
      frameCallback.setActive(false);
      delete uiMetricsStates[stateKey];
    };
  }, [active, frameCallback, stateKey]);

  return metrics;
}