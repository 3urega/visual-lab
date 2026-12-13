import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const auroraFieldsMeta = {
  id: 'aurora-fields',
  name: 'Aurora Fields',
  description:
    'Procedural animated northern lights with flowing luminous curtains.',
  family: 'light' as ExperimentFamily,
  tags: ['Atmospheric Effects', 'SkSL', 'Procedural'],
  portability: 'adaptable' as PortabilityStatus,
  primaryStack: ['Skia', 'SkSL', 'Reanimated'],
};