import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const cosmicMandalaMeta = {
  id: 'cosmic-mandala',
  name: 'Cosmic Mandala',
  description:
    'Mandala cósmico generativo: núcleo pulsante, geometría sagrada, anillos contrarrotantes y partículas orbitales.',
  family: 'geometry' as ExperimentFamily,
  tags: ['Skia', 'Reanimated', 'Sacred geometry', 'Featured'],
  portability: 'portable' as PortabilityStatus,
  primaryStack: ['Skia', 'Reanimated'],
};