import { useEffect, useState } from 'react';

const MAX_SAMPLES = 120;
const SLOW_FRAME_MS = 20;

export type FrameMetrics = {
  avgMs: number;
  p95Ms: number;
  slowFrames: number;
  derivedFps: number;
  sampleCount: number;
};

const emptyMetrics: FrameMetrics = {
  avgMs: 0,
  p95Ms: 0,
  slowFrames: 0,
  derivedFps: 0,
  sampleCount: 0,
};

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const index = Math.min(sorted.length - 1, Math.floor(sorted.length * p));
  return sorted[index] ?? 0;
}

export function useFrameMetrics(active: boolean): FrameMetrics {
  const [metrics, setMetrics] = useState<FrameMetrics>(emptyMetrics);

  useEffect(() => {
    if (!active) {
      setMetrics(emptyMetrics);
      return;
    }

    const samples: number[] = [];
    let slowFrames = 0;
    let last: number | null = null;
    let frameId = 0;

    const tick = (now: number) => {
      if (last !== null) {
        const delta = now - last;
        samples.push(delta);
        if (samples.length > MAX_SAMPLES) {
          samples.shift();
        }
        if (delta > SLOW_FRAME_MS) {
          slowFrames += 1;
        }

        if (samples.length >= 10) {
          const sorted = [...samples].sort((a, b) => a - b);
          const avg =
            sorted.reduce((sum, value) => sum + value, 0) / sorted.length;
          const p95 = percentile(sorted, 0.95);
          setMetrics({
            avgMs: Math.round(avg * 10) / 10,
            p95Ms: Math.round(p95 * 10) / 10,
            slowFrames,
            derivedFps: avg > 0 ? Math.round((1000 / avg) * 10) / 10 : 0,
            sampleCount: samples.length,
          });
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