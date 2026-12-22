/**
 * Único acoplamiento con `chakra-yantras` (en Camino: `visuals/chakra-energy`).
 */
import { ChakraEnergyScene } from '@/experiments/sacred-geometry/chakra-yantras/rendering/ChakraEnergyScene';
import { muladharaDefinitiveParameters } from '@/experiments/sacred-geometry/chakra-yantras/presets/muladharaDefinitive';
import { svadhisthanaDefinitiveParameters } from '@/experiments/sacred-geometry/chakra-yantras/presets/svadhisthanaDefinitive';
import type { ChakraYantrasParams } from '@/experiments/sacred-geometry/chakra-yantras/types';

import type { ChakraMotionId, ChakraMotionIntensity } from '../types';
import {
  fx01AwakeningVariant,
  fx01CalmVariant,
  fx01RadiantVariant,
} from '@/experiments/sacred-geometry/chakra-yantras/presets/fx01PresetVariants';

export { ChakraEnergyScene };

export function resolveYantraEnergyParams(
  chakraId: ChakraMotionId,
  intensity: ChakraMotionIntensity,
  paused: boolean,
): ChakraYantrasParams {
  const base =
    chakraId === 'svadhisthana'
      ? { ...svadhisthanaDefinitiveParameters }
      : { ...muladharaDefinitiveParameters };

  if (intensity === 'definitive') {
    return { ...base, chakraId, paused };
  }

  const variant =
    intensity === 'calm'
      ? fx01CalmVariant
      : intensity === 'awakening'
        ? fx01AwakeningVariant
        : fx01RadiantVariant;

  return {
    ...base,
    chakraId,
    ...variant,
    paused,
    geometrySource: 'energy-fx',
    geometryOnly: false,
    showReferenceOverlay: false,
  };
}