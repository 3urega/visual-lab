import { LoadSkiaWeb } from '@shopify/react-native-skia/lib/module/web/LoadSkiaWeb';
import { JsiSkApi } from '@shopify/react-native-skia/lib/module/skia/web/JsiSkia';
import { registerSkiaWorkletSerialization } from '@shopify/react-native-skia/lib/module/skia/SkiaWorkletSerialization';
import { Platform } from 'react-native';

type SkiaWebGlobals = typeof globalThis & {
  CanvasKit?: CanvasKitGlobal;
  SkiaWorkletApi?: ReturnType<typeof JsiSkApi>;
};

export type SkiaWebBootstrapOpts = {
  locateFile: (file: string) => string;
};

const MAX_FRAMES = 240;

type CanvasKitGlobal = {
  PictureRecorder?: new () => unknown;
  RuntimeEffect?: { Make: (sksl: string) => unknown };
};

export function isCanvasKitPictureRecorderReady(): boolean {
  if (Platform.OS !== 'web') {
    return true;
  }
  const ck = (globalThis as SkiaWebGlobals).CanvasKit;
  return typeof ck?.PictureRecorder === 'function';
}

export function installSkiaWorkletApi(): void {
  if (Platform.OS !== 'web') {
    return;
  }
  const globals = globalThis as SkiaWebGlobals;
  const ck = globals.CanvasKit;
  if (!ck || typeof ck.PictureRecorder !== 'function') {
    return;
  }
  globals.SkiaWorkletApi = JsiSkApi(ck);
}

/** API Skia enlazada al CanvasKit actual (web). En nativo devuelve null. */
export function getSkiaWebApi(): ReturnType<typeof JsiSkApi> | null {
  if (Platform.OS !== 'web') {
    return null;
  }
  const globals = globalThis as SkiaWebGlobals;
  if (globals.SkiaWorkletApi) {
    return globals.SkiaWorkletApi;
  }
  if (isCanvasKitPictureRecorderReady()) {
    installSkiaWorkletApi();
  }
  return globals.SkiaWorkletApi ?? null;
}

/**
 * Debe completarse antes del primer `import '@shopify/react-native-skia'`
 * (Skia.web.ts fija `JsiSkApi(global.CanvasKit)` en la primera importación).
 */
export async function bootstrapSkiaWeb(opts: SkiaWebBootstrapOpts): Promise<void> {
  if (Platform.OS !== 'web') {
    return;
  }
  await LoadSkiaWeb(opts);
  for (let frame = 0; frame < MAX_FRAMES; frame += 1) {
    if (isCanvasKitPictureRecorderReady()) {
      installSkiaWorkletApi();
      registerSkiaWorkletSerialization();
      return;
    }
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve());
    });
  }
  if (__DEV__) {
    console.error(
      '[visual-lab] CanvasKit no expone PictureRecorder. Ejecuta: npx setup-skia-web',
    );
  }
}