import type { ChakraYantrasParams } from '../types';

/** Valores FX compartidos (FX-02 plasma + FX-03 partículas). */
export const fx01Defaults: Pick<
  ChakraYantrasParams,
  | 'artworkScale'
  | 'auraIntensity'
  | 'coreIntensity'
  | 'centerBrightnessScale'
  | 'bloomIntensity'
  | 'plasmaIntensity'
  | 'plasmaSpeed'
  | 'particleDensity'
  | 'particleSpeed'
  | 'energyPulseSpeed'
  | 'overallAnimationSpeed'
  | 'geometryOnly'
  | 'paused'
  | 'glowIntensity'
  | 'breathSpeed'
> = {
  artworkScale: 0.88,
  auraIntensity: 0.68,
  coreIntensity: 0.82,
  centerBrightnessScale: 1,
  bloomIntensity: 18,
  plasmaIntensity: 0.52,
  plasmaSpeed: 0.42,
  particleDensity: 0.4,
  particleSpeed: 0.34,
  energyPulseSpeed: 0.18,
  overallAnimationSpeed: 0.35,
  geometryOnly: false,
  paused: false,
  glowIntensity: 0,
  breathSpeed: 0,
};