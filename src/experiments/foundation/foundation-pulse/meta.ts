import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const foundationPulseMeta = {
  id: 'foundation-pulse',
  name: 'Foundation Pulse',
  description:
    'Stub de validación: gradiente, órbita y pulsación con Skia y Reanimated.',
  family: 'foundation' as ExperimentFamily,
  tags: ['Skia', 'Reanimated', 'Phase A'],
  portability: 'portable' as PortabilityStatus,
  primaryStack: ['Skia', 'Reanimated'],
};