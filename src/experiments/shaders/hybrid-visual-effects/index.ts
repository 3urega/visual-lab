import type { VisualExperiment } from '@/core/Experiment';
import type { BuiltinPreset } from '@/core/presets';

import { HybridVisualEffectsComponent } from './Component';
import { hybridVisualEffectsMeta } from './meta';
import {
  ALL_PARAMETER_DEFINITIONS,
  resolveParameterDefinitions,
} from './parameterDefinitions';
import type { HybridVisualEffectsParams } from './types';
import { PRESET_PALETTES } from './utils/presetPalettes';

const defaultParameters: HybridVisualEffectsParams = {
  renderMode: 'hybrid',
  speed: 0.5,
  energyIntensity: 1.05,
  colorIntensity: 1.0,
  glow: 0.72,
  distortion: 0.42,
  particleDensity: 0.55,
  paused: false,
  noiseScale: 1.25,
  turbulence: 0.48,
  fbmOctaves: 4,
  textureScale: 1.55,
  textureContrast: 0.58,
  textureBlend: 0.52,
  textureMotion: 0.38,
  textureInfluence: 0.58,
  proceduralInfluence: 0.62,
  layerBlend: 0.5,
  surfaceDetail: 0.52,
  paletteColor1: PRESET_PALETTES.nebula[0],
  paletteColor2: PRESET_PALETTES.nebula[1],
  paletteColor3: PRESET_PALETTES.nebula[2],
  paletteColor4: PRESET_PALETTES.nebula[3],
};

const builtinPresets: BuiltinPreset<HybridVisualEffectsParams>[] = [
  {
    id: 'nebula',
    name: 'Nebula',
    description: 'Violeta, índigo y magenta cósmicos.',
    parameters: {
      ...defaultParameters,
      paletteColor1: PRESET_PALETTES.nebula[0],
      paletteColor2: PRESET_PALETTES.nebula[1],
      paletteColor3: PRESET_PALETTES.nebula[2],
      paletteColor4: PRESET_PALETTES.nebula[3],
    },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    description: 'Turquesa, verde y cian fluidos.',
    parameters: {
      ...defaultParameters,
      paletteColor1: PRESET_PALETTES.aurora[0],
      paletteColor2: PRESET_PALETTES.aurora[1],
      paletteColor3: PRESET_PALETTES.aurora[2],
      paletteColor4: PRESET_PALETTES.aurora[3],
    },
  },
  {
    id: 'solar',
    name: 'Solar',
    description: 'Dorado, ámbar y plasma cálido.',
    parameters: {
      ...defaultParameters,
      energyIntensity: 1.15,
      glow: 0.85,
      paletteColor1: PRESET_PALETTES.solar[0],
      paletteColor2: PRESET_PALETTES.solar[1],
      paletteColor3: PRESET_PALETTES.solar[2],
      paletteColor4: PRESET_PALETTES.solar[3],
    },
  },
  {
    id: 'ethereal',
    name: 'Ethereal',
    description: 'Azul claro, blanco y violeta suave.',
    parameters: {
      ...defaultParameters,
      energyIntensity: 0.95,
      glow: 0.65,
      paletteColor1: PRESET_PALETTES.ethereal[0],
      paletteColor2: PRESET_PALETTES.ethereal[1],
      paletteColor3: PRESET_PALETTES.ethereal[2],
      paletteColor4: PRESET_PALETTES.ethereal[3],
    },
  },
];

export const hybridVisualEffects: VisualExperiment<HybridVisualEffectsParams> = {
  ...hybridVisualEffectsMeta,
  defaultParameters,
  parameterDefinitions: ALL_PARAMETER_DEFINITIONS,
  resolveParameterDefinitions,
  builtinPresets,
  Component: HybridVisualEffectsComponent,
};