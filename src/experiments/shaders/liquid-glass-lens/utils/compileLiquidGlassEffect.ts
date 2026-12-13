import type { SkRuntimeEffect } from '@shopify/react-native-skia';

import { tryCompileRuntimeEffect, useSkiaRuntimeEffect } from '@/core/skia/runtimeEffect';

import { LIQUID_GLASS_LENS_SKSL } from '../shaders/liquidGlassLens.sksl';

const LOG_TAG = 'liquid-glass-lens';

export function compileLiquidGlassRuntimeEffect(): SkRuntimeEffect | null {
  return tryCompileRuntimeEffect(LIQUID_GLASS_LENS_SKSL, LOG_TAG);
}

/** Reintenta compilación por si el chunk carga antes de que CanvasKit esté listo en web. */
export function useLiquidGlassRuntimeEffect(): SkRuntimeEffect | null {
  return useSkiaRuntimeEffect(LIQUID_GLASS_LENS_SKSL, LOG_TAG);
}