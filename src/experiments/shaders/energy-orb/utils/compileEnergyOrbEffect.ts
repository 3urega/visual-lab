import type { SkRuntimeEffect } from '@shopify/react-native-skia';

import { tryCompileRuntimeEffect, useSkiaRuntimeEffect } from '@/core/skia/runtimeEffect';

import { ENERGY_ORB_SKSL } from '../shaders/energyOrb.sksl';

const LOG_TAG = 'energy-orb';

export function compileEnergyOrbRuntimeEffect(): SkRuntimeEffect | null {
  return tryCompileRuntimeEffect(ENERGY_ORB_SKSL, LOG_TAG);
}

export function useEnergyOrbRuntimeEffect(): SkRuntimeEffect | null {
  return useSkiaRuntimeEffect(ENERGY_ORB_SKSL, LOG_TAG);
}