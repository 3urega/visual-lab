import type { ChakraYantrasParams } from '../types';

type FxNumbers = Pick<
  ChakraYantrasParams,
  | 'auraIntensity'
  | 'coreIntensity'
  | 'bloomIntensity'
  | 'energyPulseSpeed'
  | 'overallAnimationSpeed'
  | 'plasmaIntensity'
  | 'plasmaSpeed'
  | 'particleDensity'
  | 'particleSpeed'
>;

export const fx01CalmVariant: FxNumbers = {
  auraIntensity: 0.52,
  coreIntensity: 0.62,
  bloomIntensity: 14,
  energyPulseSpeed: 0.12,
  overallAnimationSpeed: 0.22,
  plasmaIntensity: 0.34,
  plasmaSpeed: 0.28,
  particleDensity: 0.26,
  particleSpeed: 0.22,
};

export const fx01AwakeningVariant: FxNumbers = {
  auraIntensity: 0.72,
  coreIntensity: 0.84,
  bloomIntensity: 18,
  energyPulseSpeed: 0.22,
  overallAnimationSpeed: 0.38,
  plasmaIntensity: 0.58,
  plasmaSpeed: 0.46,
  particleDensity: 0.44,
  particleSpeed: 0.38,
};

export const fx01RadiantVariant: FxNumbers = {
  auraIntensity: 0.88,
  coreIntensity: 0.95,
  bloomIntensity: 22,
  energyPulseSpeed: 0.28,
  overallAnimationSpeed: 0.45,
  plasmaIntensity: 0.78,
  plasmaSpeed: 0.36,
  particleDensity: 0.62,
  particleSpeed: 0.46,
};