import type { SkRuntimeEffect } from '@shopify/react-native-skia';

import { tryCompileRuntimeEffect } from '@/core/skia/runtimeEffect';

const cache = new Map<string, SkRuntimeEffect | null>();

export function getCachedRuntimeEffect(sksl: string, logTag: string): SkRuntimeEffect | null {
  const key = logTag;
  if (!cache.has(key)) {
    cache.set(key, tryCompileRuntimeEffect(sksl, logTag));
  }
  return cache.get(key) ?? null;
}

export function clearRuntimeEffectCache(): void {
  cache.clear();
}