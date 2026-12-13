import { Skia, type SkRuntimeEffect } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';

import { COSMIC_HYBRID_SKSL } from '../shaders/cosmicHybrid.sksl';
import { COSMIC_PROCEDURAL_SKSL } from '../shaders/cosmicProcedural.sksl';
import { COSMIC_TEXTURED_SKSL } from '../shaders/cosmicTextured.sksl';

export type CosmicEffects = {
  procedural: SkRuntimeEffect | null;
  textured: SkRuntimeEffect | null;
  hybrid: SkRuntimeEffect | null;
};

function compileAll(): CosmicEffects {
  const procedural = Skia.RuntimeEffect.Make(COSMIC_PROCEDURAL_SKSL);
  const textured = Skia.RuntimeEffect.Make(COSMIC_TEXTURED_SKSL);
  const hybrid = Skia.RuntimeEffect.Make(COSMIC_HYBRID_SKSL);
  if (__DEV__) {
    if (!procedural) console.error('[hybrid-visual-effects] procedural compile failed');
    if (!textured) console.error('[hybrid-visual-effects] textured compile failed');
    if (!hybrid) console.error('[hybrid-visual-effects] hybrid compile failed');
  }
  return { procedural, textured, hybrid };
}

export function useCosmicEffects(): CosmicEffects {
  const [effects, setEffects] = useState<CosmicEffects>(() => compileAll());

  useEffect(() => {
    if (effects.procedural && effects.textured && effects.hybrid) {
      return;
    }
    let cancelled = false;
    let attempts = 0;
    const tryCompile = () => {
      if (cancelled || attempts > 120) {
        return;
      }
      attempts += 1;
      const next = compileAll();
      if (next.procedural && next.textured && next.hybrid) {
        setEffects(next);
        return;
      }
      requestAnimationFrame(tryCompile);
    };
    tryCompile();
    return () => {
      cancelled = true;
    };
  }, [effects.procedural, effects.textured, effects.hybrid]);

  return effects;
}