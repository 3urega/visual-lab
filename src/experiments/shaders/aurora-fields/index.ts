import type { VisualExperiment } from '@/core/Experiment';
import type { BuiltinPreset } from '@/core/presets';

import { AuroraFieldsComponent } from './Component';
import { auroraFieldsMeta } from './meta';
import type { AuroraFieldsParams } from './types';
import { PRESET_PALETTES } from './utils/presetPalettes';

const defaultParameters: AuroraFieldsParams = {
  speed: 0.55,
  intensity: 1.05,
  layers: 7,
  waviness: 0.72,
  turbulence: 0.48,
  glow: 0.62,
  height: 0.78,
  paused: false,
  paletteColor1: PRESET_PALETTES.arcticGreen[0],
  paletteColor2: PRESET_PALETTES.arcticGreen[1],
  paletteColor3: PRESET_PALETTES.arcticGreen[2],
  paletteColor4: PRESET_PALETTES.arcticGreen[3],
};

const builtinPresets: BuiltinPreset<AuroraFieldsParams>[] = [
  {
    id: 'arctic-green',
    name: 'Arctic Green',
    description: 'Verde esmeralda, turquesa y cian polar.',
    parameters: {
      ...defaultParameters,
      speed: 0.52,
      intensity: 1.1,
      waviness: 0.68,
      glow: 0.58,
      paletteColor1: PRESET_PALETTES.arcticGreen[0],
      paletteColor2: PRESET_PALETTES.arcticGreen[1],
      paletteColor3: PRESET_PALETTES.arcticGreen[2],
      paletteColor4: PRESET_PALETTES.arcticGreen[3],
    },
  },
  {
    id: 'mystic-violet',
    name: 'Mystic Violet',
    description: 'Violeta, índigo y magenta etéreos.',
    parameters: {
      ...defaultParameters,
      speed: 0.48,
      intensity: 1.0,
      waviness: 0.78,
      turbulence: 0.55,
      glow: 0.7,
      paletteColor1: PRESET_PALETTES.mysticViolet[0],
      paletteColor2: PRESET_PALETTES.mysticViolet[1],
      paletteColor3: PRESET_PALETTES.mysticViolet[2],
      paletteColor4: PRESET_PALETTES.mysticViolet[3],
    },
  },
  {
    id: 'celestial-blue',
    name: 'Celestial Blue',
    description: 'Azul profundo, eléctrico y turquesa.',
    parameters: {
      ...defaultParameters,
      speed: 0.5,
      intensity: 0.98,
      waviness: 0.7,
      turbulence: 0.42,
      glow: 0.65,
      height: 0.82,
      paletteColor1: PRESET_PALETTES.celestialBlue[0],
      paletteColor2: PRESET_PALETTES.celestialBlue[1],
      paletteColor3: PRESET_PALETTES.celestialBlue[2],
      paletteColor4: PRESET_PALETTES.celestialBlue[3],
    },
  },
  {
    id: 'solar-aurora',
    name: 'Solar Aurora',
    description: 'Dorado, ámbar y rojo suave — aurora cálida.',
    parameters: {
      ...defaultParameters,
      speed: 0.58,
      intensity: 1.12,
      waviness: 0.75,
      turbulence: 0.5,
      glow: 0.72,
      height: 0.74,
      paletteColor1: PRESET_PALETTES.solarAurora[0],
      paletteColor2: PRESET_PALETTES.solarAurora[1],
      paletteColor3: PRESET_PALETTES.solarAurora[2],
      paletteColor4: PRESET_PALETTES.solarAurora[3],
    },
  },
];

export const auroraFields: VisualExperiment<AuroraFieldsParams> = {
  ...auroraFieldsMeta,
  defaultParameters,
  parameterDefinitions: [
    {
      key: 'speed',
      label: 'Speed',
      type: 'number',
      min: 0.2,
      max: 1.5,
      step: 0.05,
    },
    {
      key: 'intensity',
      label: 'Intensity',
      type: 'number',
      min: 0.3,
      max: 1.8,
      step: 0.05,
    },
    {
      key: 'layers',
      label: 'Layers',
      type: 'number',
      min: 3,
      max: 9,
      step: 1,
    },
    {
      key: 'waviness',
      label: 'Waviness',
      type: 'number',
      min: 0,
      max: 1.2,
      step: 0.05,
    },
    {
      key: 'turbulence',
      label: 'Turbulence',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.05,
    },
    {
      key: 'glow',
      label: 'Glow',
      type: 'number',
      min: 0,
      max: 1.5,
      step: 0.05,
    },
    {
      key: 'height',
      label: 'Height',
      type: 'number',
      min: 0.35,
      max: 1,
      step: 0.05,
    },
    {
      key: 'paused',
      label: 'Pausar animación',
      type: 'boolean',
    },
  ],
  builtinPresets,
  Component: AuroraFieldsComponent,
};