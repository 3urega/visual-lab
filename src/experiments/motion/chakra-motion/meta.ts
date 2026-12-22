import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const chakraMotionRuntimeMeta = {
  id: 'chakra-motion-runtime',
  name: 'Chakra Motion — runtime',
  description:
    'CMS-01 B1: reloj de escena, secuencia y escena sonda Skia (sin portal/apertura aún).',
  family: 'motion' as ExperimentFamily,
  tags: ['Skia', 'Reanimated', 'CMS-01', 'Chakras'],
  portability: 'adaptable' as PortabilityStatus,
  primaryStack: ['Skia', 'Reanimated', 'Worklets'],
};