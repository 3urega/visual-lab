import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const hybridVisualEffectsMeta = {
  id: 'hybrid-visual-effects',
  name: 'Hybrid Visual Effects',
  description:
    'Compare procedural graphics, animated textures and hybrid visual compositions.',
  family: 'shaders' as ExperimentFamily,
  tags: ['Visual Compositions', 'SkSL', 'Comparison'],
  portability: 'adaptable' as PortabilityStatus,
  primaryStack: ['Skia', 'SkSL', 'Reanimated', 'PNG assets'],
};