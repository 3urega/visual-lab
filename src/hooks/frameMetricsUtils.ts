const MAX_SAMPLES = 120;

export type FrameMetrics = {
  avgMs: number;
  p95Ms: number;
  slowFrames: number;
  derivedFps: number;
  sampleCount: number;
  /** Porcentaje de muestras por encima del umbral (0–100). */
  overThresholdPct: number;
};

export const emptyFrameMetrics: FrameMetrics = {
  avgMs: 0,
  p95Ms: 0,
  slowFrames: 0,
  derivedFps: 0,
  sampleCount: 0,
  overThresholdPct: 0,
};

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const index = Math.min(sorted.length - 1, Math.floor(sorted.length * p));
  return sorted[index] ?? 0;
}

export function computeFrameMetrics(
  samples: number[],
  slowFrames: number,
  slowThresholdMs: number,
): FrameMetrics {
  if (samples.length < 10) {
    return emptyFrameMetrics;
  }
  const sorted = [...samples].sort((a, b) => a - b);
  const avg = sorted.reduce((sum, value) => sum + value, 0) / sorted.length;
  const p95 = percentile(sorted, 0.95);
  const over = samples.filter((d) => d > slowThresholdMs).length;
  return {
    avgMs: Math.round(avg * 10) / 10,
    p95Ms: Math.round(p95 * 10) / 10,
    slowFrames,
    derivedFps: avg > 0 ? Math.round((1000 / avg) * 10) / 10 : 0,
    sampleCount: samples.length,
    overThresholdPct: Math.round((over / samples.length) * 1000) / 10,
  };
}

export const JS_SLOW_FRAME_MS = 20;
export const UI_SLOW_FRAME_MS = 32;

export const METRICS_PUBLISH_INTERVAL_MS = 500;

export const MAX_METRICS_SAMPLES = MAX_SAMPLES;