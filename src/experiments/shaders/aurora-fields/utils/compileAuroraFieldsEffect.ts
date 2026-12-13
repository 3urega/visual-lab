import type { SkRuntimeEffect } from '@shopify/react-native-skia';

import { tryCompileRuntimeEffect, useSkiaRuntimeEffect } from '@/core/skia/runtimeEffect';

import { AURORA_FIELDS_SKSL } from '../shaders/auroraFields.sksl';

const LOG_TAG = 'aurora-fields';

export function compileAuroraFieldsRuntimeEffect(): SkRuntimeEffect | null {
  return tryCompileRuntimeEffect(AURORA_FIELDS_SKSL, LOG_TAG);
}

export function useAuroraFieldsRuntimeEffect(): SkRuntimeEffect | null {
  return useSkiaRuntimeEffect(AURORA_FIELDS_SKSL, LOG_TAG);
}