import type { ChakraMotionId } from '../types';

import { muladharaMotionProfile } from './muladhara';
import { svadhisthanaMotionProfile } from './svadhisthana';
import type { ChakraMotionProfile } from './types';

const PROFILES: Record<ChakraMotionId, ChakraMotionProfile> = {
  muladhara: muladharaMotionProfile,
  svadhisthana: svadhisthanaMotionProfile,
};

export function getChakraMotionProfile(id: ChakraMotionId): ChakraMotionProfile {
  return PROFILES[id];
}

export function listChakraMotionProfiles(): ChakraMotionProfile[] {
  return Object.values(PROFILES);
}