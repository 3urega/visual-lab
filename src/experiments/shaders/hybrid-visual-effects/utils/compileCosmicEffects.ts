import type { SkRuntimeEffect } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';

import { tryCompileRuntimeEffect } from '@/core/skia/runtimeEffect';

import { COSMIC_HYBRID_SKSL } from '../shaders/cosmicHybrid.sksl';
import { COSMIC_PROCEDURAL_SKSL } from '../shaders/cosmicProcedural.sksl';
import { COSMIC_TEXTURED_SKSL } from '../shaders/cosmicTextured.sksl';

export type CosmicEffects = {
  procedural: SkRuntimeEffect | null;
  textured: SkRuntimeEffect | null;
  hybrid: SkRuntimeEffect | null;
};

const EMPTY_EFFECTS: CosmicEffects = {
  procedural: null,
  textured: null,
  hybrid: null,
};

function compileAll(): CosmicEffects {
  return {
    procedural: tryCompileRuntimeEffect(COSMIC_PROCEDURAL_SKSL, 'hybrid-procedural'),
    textured: tryCompileRuntimeEffect(COSMIC_TEXTURED_SKSL, 'hybrid-textured'),
    hybrid: tryCompileRuntimeEffect(COSMIC_HYBRID_SKSL, 'hybrid-hybrid'),
  };
}

function isComplete(effects: CosmicEffects): boolean {
  return Boolean(effects.procedural && effects.textured && effects.hybrid);
}

export function useCosmicEffects(): CosmicEffects {
  const [effects, setEffects] = useState<CosmicEffects>(EMPTY_EFFECTS);

  useEffect(() => {
    if (isComplete(effects)) {
      return;
    }
    let cancelled = false;
    let attempts = 0;
    const attempt = () => {
      if (cancelled || attempts > 120) {
        return;
      }
      attempts += 1;
      const next = compileAll();
      if (isComplete(next)) {
        setEffects(next);
        return;
      }
      requestAnimationFrame(attempt);
    };
    attempt();
    return () => {
      cancelled = true;
    };
  }, [effects.procedural, effects.textured, effects.hybrid]);

  return effects;
}