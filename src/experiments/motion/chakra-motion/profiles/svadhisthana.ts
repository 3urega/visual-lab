import type { ChakraMotionProfile } from './types';

export const svadhisthanaMotionProfile: ChakraMotionProfile = {
  id: 'svadhisthana',
  palette: {
    shadow: '#8a3a00',
    deep: '#E65100',
    mid: '#ff8a33',
    bright: '#f5d08a',
    highlight: '#fff0cc',
    background: ['#0a0806', '#140e0a', '#080604'],
  },
  pulse: { shape: 'wave', periodS: 8, depth: 0.62 },
  particles: {
    behavior: 'droplets',
    count: 44,
    size: [0.9, 2.8],
    speed: 0.36,
    turbulence: 0.48,
  },
  field: { kind: 'caustics', intensity: 0.48, speed: 0.38 },
  timing: { openingS: 5.5, integrationS: 8 },
  ambientLevel: 0.68,
};