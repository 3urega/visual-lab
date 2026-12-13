import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const mandalaRotationMeta = {
  id: 'mandala-rotation',
  name: 'Mandala Rotation',
  description: 'Geometría radial simétrica con rotación continua y halo configurable.',
  family: 'geometry' as ExperimentFamily,
  tags: ['Skia', 'Sacred geometry', 'Rotation'],
  portability: 'portable' as PortabilityStatus,
  primaryStack: ['Skia', 'Reanimated'],
};