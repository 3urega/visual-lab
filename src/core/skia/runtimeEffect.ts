import { Skia, type SkRuntimeEffect } from '@shopify/react-native-skia';
import { Platform } from 'react-native';
import { useEffect, useState } from 'react';

import { getSkiaWebApi, isCanvasKitPictureRecorderReady } from './webBootstrap';

const MAX_COMPILE_ATTEMPTS = 240;

function getSkiaApiForRuntimeCompile() {
  if (Platform.OS === 'web') {
    return getSkiaWebApi();
  }
  return Skia;
}

/**
 * Compila SkSL cuando CanvasKit está listo (web: no llamar en useState initializer).
 */
export function tryCompileRuntimeEffect(
  sksl: string,
  logTag: string,
): SkRuntimeEffect | null {
  if (!isCanvasKitPictureRecorderReady()) {
    return null;
  }
  const api = getSkiaApiForRuntimeCompile();
  if (!api) {
    return null;
  }
  try {
    const runtimeEffect = api.RuntimeEffect;
    if (!runtimeEffect || typeof runtimeEffect.Make !== 'function') {
      return null;
    }
    // No extraer `.Make`: en web es método de Host y pierde `this.CanvasKit`.
    const effect = runtimeEffect.Make(sksl) as SkRuntimeEffect | null;
    if (!effect && __DEV__) {
      console.error(`[${logTag}] Skia.RuntimeEffect.Make returned null`);
    }
    return effect;
  } catch (error) {
    if (__DEV__) {
      console.warn(`[${logTag}] RuntimeEffect compile skipped (Skia not ready)`, error);
    }
    return null;
  }
}

export function useSkiaRuntimeEffect(sksl: string, logTag: string): SkRuntimeEffect | null {
  const [effect, setEffect] = useState<SkRuntimeEffect | null>(null);

  useEffect(() => {
    if (effect) {
      return;
    }
    let cancelled = false;
    let attempts = 0;
    let warned = false;
    const attempt = () => {
      if (cancelled || attempts > MAX_COMPILE_ATTEMPTS) {
        return;
      }
      attempts += 1;
      const next = tryCompileRuntimeEffect(sksl, logTag);
      if (next) {
        setEffect(next);
        return;
      }
      if (__DEV__ && !warned && attempts > 30) {
        warned = true;
        console.warn(
          `[${logTag}] Aún compilando shader (CanvasKit/SkiaWorkletApi); reintentando…`,
        );
      }
      requestAnimationFrame(attempt);
    };
    attempt();
    return () => {
      cancelled = true;
    };
  }, [effect, sksl, logTag]);

  return effect;
}