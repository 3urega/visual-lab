import { Skia, type SkRuntimeEffect } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';

import { ENERGY_ORB_SKSL } from '../shaders/energyOrb.sksl';

export function compileEnergyOrbRuntimeEffect(): SkRuntimeEffect | null {
  const effect = Skia.RuntimeEffect.Make(ENERGY_ORB_SKSL);
  if (!effect && __DEV__) {
    console.error('[energy-orb] Skia.RuntimeEffect.Make failed');
  }
  return effect;
}

export function useEnergyOrbRuntimeEffect(): SkRuntimeEffect | null {
  const [effect, setEffect] = useState<SkRuntimeEffect | null>(() =>
    compileEnergyOrbRuntimeEffect(),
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
      const next = compileEnergyOrbRuntimeEffect();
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