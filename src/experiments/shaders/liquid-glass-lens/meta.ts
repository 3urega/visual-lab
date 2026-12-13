import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const liquidGlassLensMeta = {
  id: 'liquid-glass-lens',
  name: 'Liquid Glass Lens',
  description:
    'Interactive liquid glass lens with real-time refraction, distortion and lighting.',
  family: 'shaders' as ExperimentFamily,
  tags: ['SkSL', 'Shaders & Refraction', 'Gesture'],
  portability: 'adaptable' as PortabilityStatus,
  primaryStack: ['Skia', 'SkSL', 'Reanimated', 'Gesture Handler'],
};