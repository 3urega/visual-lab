import type { ChakraMotionId } from '../types';

export type PulseShape = 'earth' | 'wave' | 'solar' | 'organic' | 'resonance' | 'orbital' | 'radial';

export type ParticleBehavior = 'embers' | 'droplets' | 'pollen' | 'ascend-radial' | 'orbital-mirror';

export type ChakraMotionProfile = {
  id: ChakraMotionId;
  palette: {
    shadow: string;
    deep: string;
    mid: string;
    bright: string;
    highlight: string;
    background: readonly [string, string, string];
  };
  pulse: { shape: PulseShape; periodS: number; depth: number };
  particles: {
    behavior: ParticleBehavior;
    count: number;
    size: readonly [number, number];
    speed: number;
    turbulence: number;
  };
  field: { kind: 'plasma' | 'caustics' | 'none'; intensity: number; speed: number };
  timing: { openingS: number; integrationS: number };
  ambientLevel: number;
};