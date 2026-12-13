import { Skia, type SkRuntimeEffect } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';

import { AURORA_FIELDS_SKSL } from '../shaders/auroraFields.sksl';

export function compileAuroraFieldsRuntimeEffect(): SkRuntimeEffect | null {
  const effect = Skia.RuntimeEffect.Make(AURORA_FIELDS_SKSL);
  if (!effect && __DEV__) {
    console.error('[aurora-fields] Skia.RuntimeEffect.Make failed');
  }
  return effect;
}

export function useAuroraFieldsRuntimeEffect(): SkRuntimeEffect | null {
  const [effect, setEffect] = useState<SkRuntimeEffect | null>(() =>
    compileAuroraFieldsRuntimeEffect(),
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
      const next = compileAuroraFieldsRuntimeEffect();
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