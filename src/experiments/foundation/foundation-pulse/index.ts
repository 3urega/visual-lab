import type { VisualExperiment } from '@/core/Experiment';

import { FoundationPulseComponent } from './Component';
import { foundationPulseMeta } from './meta';
import type { FoundationPulseParams } from './types';

const defaultParameters: FoundationPulseParams = {
  radius: 36,
  glow: 18,
  color: '#7aa8ff',
  travel: 1,
};

export const foundationPulse: VisualExperiment<FoundationPulseParams> = {
  ...foundationPulseMeta,
  defaultParameters,
  parameterDefinitions: [
    {
      key: 'radius',
      label: 'Radio',
      type: 'number',
      min: 12,
      max: 80,
      step: 1,
    },
    {
      key: 'glow',
      label: 'Glow',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
    },
    { key: 'color', label: 'Color', type: 'color' },
    {
      key: 'travel',
      label: 'Recorrido',
      type: 'number',
      min: 0.2,
      max: 1,
      step: 0.05,
    },
  ],
  builtinPresets: [],
  Component: FoundationPulseComponent,
};