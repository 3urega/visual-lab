import { Skia, type SkRuntimeEffect } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';

import { LIQUID_GLASS_LENS_SKSL } from '../shaders/liquidGlassLens.sksl';

export function compileLiquidGlassRuntimeEffect(): SkRuntimeEffect | null {
  const effect = Skia.RuntimeEffect.Make(LIQUID_GLASS_LENS_SKSL);
  if (!effect && __DEV__) {
    console.error('[liquid-glass-lens] Skia.RuntimeEffect.Make failed');
  }
  return effect;
}

/** Reintenta compilación por si el chunk carga antes de que CanvasKit esté listo en web. */
export function useLiquidGlassRuntimeEffect(): SkRuntimeEffect | null {
  const [effect, setEffect] = useState<SkRuntimeEffect | null>(() =>
    compileLiquidGlassRuntimeEffect(),
  );

  useEffect(() => {
    if (effect) {
      return;
    }
    let cancelled = false;
    let attempts = 0;
    const tryCompile = () => {
      if (cancelled || attempts > 120) {
        return;
      }
      attempts += 1;
      const next = compileLiquidGlassRuntimeEffect();
      if (next) {
        setEffect(next);
        return;
      }
      requestAnimationFrame(tryCompile);
    };
    tryCompile();
    return () => {
      cancelled = true;
    };
  }, [effect]);

  return effect;
}