import type { JsiSkApi } from '@shopify/react-native-skia/lib/module/skia/web/JsiSkia';

declare global {
  // eslint-disable-next-line no-var
  var SkiaWorkletApi: ReturnType<typeof JsiSkApi> | undefined;
}

export {};