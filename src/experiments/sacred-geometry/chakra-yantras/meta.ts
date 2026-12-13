import type { ExperimentFamily } from '@/core/Experiment';
import type { PortabilityStatus } from '@/core/portability';

export const chakraYantrasMeta = {
  id: 'chakra-yantras',
  name: 'Chakra Yantras',
  description:
    'Yantras sagrados: Muladhara — GVD con variantes SVG (preview) y baseline procedural G1.',
  family: 'geometry' as ExperimentFamily,
  tags: ['Skia', 'Reanimated', 'Sacred geometry', 'Chakras'],
  portability: 'adaptable' as PortabilityStatus,
  primaryStack: ['Skia', 'Reanimated'],
};