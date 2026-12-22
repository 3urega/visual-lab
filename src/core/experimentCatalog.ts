import type { ExperimentFamily } from './Experiment';
import type { PortabilityStatus } from './portability';
import { foundationPulseMeta } from '@/experiments/foundation/foundation-pulse/meta';
import { chakraYantrasMeta } from '@/experiments/sacred-geometry/chakra-yantras/meta';
import { cosmicMandalaMeta } from '@/experiments/sacred-geometry/cosmic-mandala/meta';
import { auroraFieldsMeta } from '@/experiments/shaders/aurora-fields/meta';
import { energyOrbMeta } from '@/experiments/shaders/energy-orb/meta';
import { hybridVisualEffectsMeta } from '@/experiments/shaders/hybrid-visual-effects/meta';
import { liquidGlassLensMeta } from '@/experiments/shaders/liquid-glass-lens/meta';
import { mandalaRotationMeta } from '@/experiments/sacred-geometry/mandala-rotation/meta';
import { chakraMotionRuntimeMeta } from '@/experiments/motion/chakra-motion/meta';

export type ExperimentMeta = {
  id: string;
  name: string;
  description: string;
  family: ExperimentFamily;
  tags: string[];
  /** Android First — ver docs/PORTABILITY-POLICY.md */
  portability: PortabilityStatus;
  /** p. ej. Skia, Reanimated, SkSL */
  primaryStack: string[];
};

const catalog: ExperimentMeta[] = [
  energyOrbMeta,
  auroraFieldsMeta,
  hybridVisualEffectsMeta,
  liquidGlassLensMeta,
  chakraYantrasMeta,
  cosmicMandalaMeta,
  foundationPulseMeta,
  mandalaRotationMeta,
  chakraMotionRuntimeMeta,
];

if (__DEV__) {
  const ids = catalog.map((item) => item.id);
  if (new Set(ids).size !== ids.length) {
    throw new Error('[experimentCatalog] Duplicate experiment ids detected');
  }
}

export function getExperimentCatalog(): ExperimentMeta[] {
  return catalog;
}

export function getExperimentMetaById(id: string): ExperimentMeta | undefined {
  return catalog.find((item) => item.id === id);
}