import type { ChakraMotionProfile } from './types';

export const muladharaMotionProfile: ChakraMotionProfile = {
  id: 'muladhara',
  palette: {
    shadow: '#5a0a12',
    deep: '#c41e3a',
    mid: '#d84355',
    bright: '#f0c878',
    highlight: '#fff4d6',
    background: ['#0a0508', '#12080c', '#08040a'],
  },
  pulse: { shape: 'earth', periodS: 6, depth: 0.85 },
  particles: {
    behavior: 'embers',
    count: 40,
    size: [1, 3.2],
    speed: 0.42,
    turbulence: 0.22,
  },
  field: { kind: 'plasma', intensity: 0.52, speed: 0.42 },
  timing: { openingS: 6, integrationS: 8.5 },
  ambientLevel: 0.72,
};