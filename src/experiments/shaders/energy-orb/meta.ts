import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const energyOrbMeta = {
  id: 'energy-orb',
  name: 'Energy Orb',
  description: 'Organic animated energy sphere powered by Skia shaders.',
  family: 'shaders' as ExperimentFamily,
  tags: ['SkSL', 'Shaders & Energy'],
  portability: 'portable' as PortabilityStatus,
  primaryStack: ['Skia', 'SkSL', 'Reanimated'],
};