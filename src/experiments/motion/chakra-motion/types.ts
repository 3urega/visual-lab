export type ChakraMotionId = 'muladhara' | 'svadhisthana';

export type ChakraMotionIntensity = 'calm' | 'awakening' | 'radiant' | 'definitive';

export type ReducedMotionMode = 'system' | 'on' | 'off';

export type QualityTier = 'auto' | 'high' | 'balanced' | 'low';

export type SequenceEndReason = 'finished' | 'skipped' | 'reduced-motion' | 'fallback';

export type ChakraMotionLabParams = {
  chakra: ChakraMotionId;
  paused: boolean;
  speed: number;
  reducedMotion: ReducedMotionMode;
  quality: QualityTier;
  sequenceDurationSec: number;
  showSequenceHud: boolean;
};

export function isChakraMotionId(value: string): value is ChakraMotionId {
  return value === 'muladhara' || value === 'svadhisthana';
}