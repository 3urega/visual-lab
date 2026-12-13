import type { VisualExperiment } from '@/core/Experiment';
import type { BuiltinPreset } from '@/core/presets';

import { MandalaRotationComponent } from './Component';
import { mandalaRotationMeta } from './meta';
import type { MandalaRotationParams } from './types';

const defaultParameters: MandalaRotationParams = {
  segments: 12,
  innerRadius: 42,
  outerRadius: 148,
  strokeWidth: 2,
  color: '#7aa8ff',
  accentColor: '#c4a4ff',
  glow: 12,
  rotationSpeed: 0.55,
};

const builtinPresets: BuiltinPreset<MandalaRotationParams>[] = [
  {
    id: 'soft-lotus',
    name: 'Soft Lotus',
    description: 'Curvas suaves, rotación lenta.',
    parameters: {
      ...defaultParameters,
      segments: 8,
      glow: 16,
      rotationSpeed: 0.25,
      color: '#8ec5ff',
      accentColor: '#e8d4ff',
    },
  },
  {
    id: 'sharp-mandala',
    name: 'Sharp Mandala',
    description: 'Muchos radios, trazo definido.',
    parameters: {
      ...defaultParameters,
      segments: 24,
      strokeWidth: 1.5,
      glow: 6,
      rotationSpeed: 0.7,
      color: '#a8c8ff',
      accentColor: '#ffffff',
    },
  },
  {
    id: 'slow-meditation',
    name: 'Slow Meditation',
    description: 'Giro muy pausado, halo amplio.',
    parameters: {
      ...defaultParameters,
      segments: 10,
      rotationSpeed: 0.12,
      glow: 22,
      outerRadius: 132,
    },
  },
  {
    id: 'fast-trance',
    name: 'Fast Trance',
    description: 'Rotación rápida, contraste alto.',
    parameters: {
      ...defaultParameters,
      segments: 16,
      rotationSpeed: 0.95,
      glow: 10,
      color: '#5a8fff',
      accentColor: '#ff9de2',
    },
  },
];

export const mandalaRotation: VisualExperiment<MandalaRotationParams> = {
  ...mandalaRotationMeta,
  defaultParameters,
  parameterDefinitions: [
    {
      key: 'segments',
      label: 'Segmentos',
      type: 'number',
      min: 4,
      max: 36,
      step: 1,
    },
    {
      key: 'innerRadius',
      label: 'Radio interior',
      type: 'number',
      min: 16,
      max: 120,
      step: 1,
    },
    {
      key: 'outerRadius',
      label: 'Radio exterior',
      type: 'number',
      min: 80,
      max: 220,
      step: 1,
    },
    {
      key: 'strokeWidth',
      label: 'Grosor',
      type: 'number',
      min: 0.5,
      max: 6,
      step: 0.5,
    },
    { key: 'color', label: 'Color', type: 'color' },
    { key: 'accentColor', label: 'Acento', type: 'color' },
    {
      key: 'glow',
      label: 'Glow',
      type: 'number',
      min: 0,
      max: 32,
      step: 1,
    },
    {
      key: 'rotationSpeed',
      label: 'Velocidad',
      type: 'number',
      min: 0.05,
      max: 1,
      step: 0.05,
    },
  ],
  builtinPresets,
  Component: MandalaRotationComponent,
};