import { useEffect, useState } from 'react';

import {
  computeFrameMetrics,
  emptyFrameMetrics,
  JS_SLOW_FRAME_MS,
  MAX_METRICS_SAMPLES,
  METRICS_PUBLISH_INTERVAL_MS,
  type FrameMetrics,
} from './frameMetricsUtils';

export type { FrameMetrics } from './frameMetricsUtils';

export function useFrameMetrics(active: boolean): FrameMetrics {
  const [metrics, setMetrics] = useState<FrameMetrics>(emptyFrameMetrics);

  useEffect(() => {
    if (!active) {
      setMetrics(emptyFrameMetrics);
      return;
    }

    const samples: number[] = [];
    let slowFrames = 0;
    let last: number | null = null;
    let frameId = 0;
    let lastPublish = 0;
    let latest = emptyFrameMetrics;

    const tick = (now: number) => {
      if (last !== null) {
        const delta = now - last;
        samples.push(delta);
        if (samples.length > MAX_METRICS_SAMPLES) {
          samples.shift();
        }
        if (delta > JS_SLOW_FRAME_MS) {
          slowFrames += 1;
        }

        if (samples.length >= 10) {
          latest = computeFrameMetrics(samples, slowFrames, JS_SLOW_FRAME_MS);
          if (now - lastPublish >= METRICS_PUBLISH_INTERVAL_MS) {
            lastPublish = now;
            setMetrics(latest);
          }
        }
      }
      last = now;
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [active]);

  return metrics;
}