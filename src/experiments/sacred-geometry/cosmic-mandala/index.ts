import type { VisualExperiment } from '@/core/Experiment';
import type { BuiltinPreset } from '@/core/presets';

import { CosmicMandalaComponent } from './Component';
import { cosmicMandalaMeta } from './meta';
import type { ColorPaletteId } from './palettes';
import type { CosmicMandalaParams } from './types';

const paletteOptions: { value: ColorPaletteId; label: string }[] = [
  { value: 'cosmicGold', label: 'Cosmic Gold' },
  { value: 'etherealViolet', label: 'Ethereal Violet' },
  { value: 'celestialBlue', label: 'Celestial Blue' },
  { value: 'sacredEnergy', label: 'Sacred Energy' },
];

const defaultParameters: CosmicMandalaParams = {
  symmetry: 17,
  ringCount: 5,
  rotationSpeed: 0.2,
  geometryScale: 1,
  coreIntensity: 0.88,
  pulseSpeed: 0.18,
  glowIntensity: 11,
  particleCount: 20,
  particleSpeed: 0.32,
  colorPalette: 'cosmicGold',
};

const builtinPresets: BuiltinPreset<CosmicMandalaParams>[] = [
  {
    id: 'cosmic-gold',
    name: 'Cosmic Gold',
    description: 'Dorado solemnio, movimiento lento, geometría detallada.',
    parameters: {
      ...defaultParameters,
      symmetry: 18,
      rotationSpeed: 0.2,
      pulseSpeed: 0.16,
      glowIntensity: 11,
      particleCount: 20,
      particleSpeed: 0.28,
      coreIntensity: 0.9,
      colorPalette: 'cosmicGold',
    },
  },
  {
    id: 'ethereal-violet',
    name: 'Ethereal Violet',
    description: 'Violeta difuso, halos amplios, partículas delicadas.',
    parameters: {
      ...defaultParameters,
      symmetry: 11,
      ringCount: 4,
      rotationSpeed: 0.24,
      pulseSpeed: 0.2,
      glowIntensity: 23,
      particleCount: 32,
      particleSpeed: 0.26,
      coreIntensity: 0.65,
      colorPalette: 'etherealViolet',
    },
  },
  {
    id: 'celestial-blue',
    name: 'Celestial Blue',
    description: 'Azul eléctrico, anillos marcados, ritmo más vivo.',
    parameters: {
      ...defaultParameters,
      symmetry: 14,
      ringCount: 5,
      rotationSpeed: 0.58,
      pulseSpeed: 0.42,
      glowIntensity: 7,
      particleCount: 30,
      particleSpeed: 0.62,
      geometryScale: 1.05,
      coreIntensity: 0.78,
      colorPalette: 'celestialBlue',
    },
  },
  {
    id: 'sacred-energy',
    name: 'Sacred Energy',
    description: 'Magenta y oro, núcleo intenso, alta densidad.',
    parameters: {
      ...defaultParameters,
      symmetry: 19,
      ringCount: 6,
      rotationSpeed: 0.36,
      pulseSpeed: 0.38,
      glowIntensity: 13,
      particleCount: 42,
      particleSpeed: 0.48,
      coreIntensity: 0.95,
      geometryScale: 1.06,
      colorPalette: 'sacredEnergy',
    },
  },
];

export const cosmicMandala: VisualExperiment<CosmicMandalaParams> = {
  ...cosmicMandalaMeta,
  defaultParameters,
  parameterDefinitions: [
    {
      key: 'symmetry',
      label: 'Symmetry',
      type: 'number',
      min: 6,
      max: 24,
      step: 1,
    },
    {
      key: 'ringCount',
      label: 'Ring Count',
      type: 'number',
      min: 2,
      max: 6,
      step: 1,
    },
    {
      key: 'rotationSpeed',
      label: 'Rotation Speed',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.05,
    },
    {
      key: 'geometryScale',
      label: 'Geometry Scale',
      type: 'number',
      min: 0.55,
      max: 1.15,
      step: 0.05,
    },
    {
      key: 'coreIntensity',
      label: 'Core Intensity',
      type: 'number',
      min: 0.2,
      max: 1,
      step: 0.05,
    },
    {
      key: 'pulseSpeed',
      label: 'Pulse Speed',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.05,
    },
    {
      key: 'glowIntensity',
      label: 'Glow Intensity',
      type: 'number',
      min: 0,
      max: 22,
      step: 1,
    },
    {
      key: 'particleCount',
      label: 'Particle Count',
      type: 'number',
      min: 0,
      max: 48,
      step: 1,
    },
    {
      key: 'particleSpeed',
      label: 'Particle Speed',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.05,
    },
    {
      key: 'colorPalette',
      label: 'Color Palette',
      type: 'enum',
      options: paletteOptions,
    },
  ],
  builtinPresets,
  Component: CosmicMandalaComponent,
};