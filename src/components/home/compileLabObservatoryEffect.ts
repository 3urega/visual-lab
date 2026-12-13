import type { SkRuntimeEffect } from '@shopify/react-native-skia';

import { tryCompileRuntimeEffect, useSkiaRuntimeEffect } from '@/core/skia/runtimeEffect';

import { LAB_OBSERVATORY_SKSL } from './shaders/labObservatory.sksl';

const LOG_TAG = 'lab-observatory';

export function compileLabObservatoryRuntimeEffect(): SkRuntimeEffect | null {
  return tryCompileRuntimeEffect(LAB_OBSERVATORY_SKSL, LOG_TAG);
}

export function useLabObservatoryRuntimeEffect(): SkRuntimeEffect | null {
  return useSkiaRuntimeEffect(LAB_OBSERVATORY_SKSL, LOG_TAG);
}