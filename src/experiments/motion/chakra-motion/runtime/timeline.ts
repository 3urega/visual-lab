export function clamp01(value: number): number {
  'worklet';
  return Math.min(1, Math.max(0, value));
}

export function easeInOutCubic(t: number): number {
  'worklet';
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** Progreso local 0…1 dentro de [start, end] del progreso global 0…1. */
export function segment(
  progress: number,
  start: number,
  end: number,
  easing: (t: number) => number = easeInOutCubic,
): number {
  'worklet';
  if (end <= start) {
    return progress >= end ? 1 : 0;
  }
  const t = clamp01((progress - start) / (end - start));
  return easing(t);
}