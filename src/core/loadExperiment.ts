import type { VisualExperiment } from './Experiment';

export async function loadExperiment(
  id: string,
): Promise<VisualExperiment<Record<string, unknown>> | undefined> {
  switch (id) {
    case 'foundation-pulse': {
      const module = await import('@/experiments/foundation/foundation-pulse');
      return module.foundationPulse as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'mandala-rotation': {
      const module = await import('@/experiments/sacred-geometry/mandala-rotation');
      return module.mandalaRotation as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'cosmic-mandala': {
      const module = await import('@/experiments/sacred-geometry/cosmic-mandala');
      return module.cosmicMandala as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'chakra-yantras': {
      const module = await import('@/experiments/sacred-geometry/chakra-yantras');
      return module.chakraYantras as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'liquid-glass-lens': {
      const module = await import('@/experiments/shaders/liquid-glass-lens');
      return module.liquidGlassLens as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'energy-orb': {
      const module = await import('@/experiments/shaders/energy-orb');
      return module.energyOrb as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'aurora-fields': {
      const module = await import('@/experiments/shaders/aurora-fields');
      return module.auroraFields as unknown as VisualExperiment<Record<string, unknown>>;
    }
    case 'hybrid-visual-effects': {
      const module = await import('@/experiments/shaders/hybrid-visual-effects');
      return module.hybridVisualEffects as unknown as VisualExperiment<
        Record<string, unknown>
      >;
    }
    case 'chakra-motion-runtime': {
      const module = await import('@/experiments/motion/chakra-motion');
      return module.chakraMotionRuntime as unknown as VisualExperiment<Record<string, unknown>>;
    }
    default:
      return undefined;
  }
}