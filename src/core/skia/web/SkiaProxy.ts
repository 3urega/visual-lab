import { JsiSkApi } from '@shopify/react-native-skia/lib/module/skia/web/JsiSkia';

import { getSkiaWebApi } from '../webBootstrap';

type SkiaWebApi = ReturnType<typeof JsiSkApi>;

function readSkiaMember(api: SkiaWebApi, prop: string | symbol): unknown {
  const value = Reflect.get(api, prop) as unknown;
  if (typeof value === 'function') {
    return (value as (...args: unknown[]) => unknown).bind(api);
  }
  return value;
}

function invokeSkiaMember(
  prop: string | symbol,
  nestedProp: string | symbol | undefined,
  args: unknown[],
): unknown {
  const api = getSkiaWebApi();
  if (!api) {
    return null;
  }
  let target: unknown = Reflect.get(api, prop);
  if (nestedProp !== undefined) {
    target = Reflect.get(target as object, nestedProp);
  }
  if (typeof target === 'function') {
    const parent = nestedProp !== undefined ? Reflect.get(api, prop) : api;
    return target.apply(parent, args);
  }
  return target;
}

function createDeferredSkiaValue(prop: string | symbol): unknown {
  return new Proxy(
    () => {
      /* callable Skia factory */
    },
    {
      get(_target, nestedProp) {
        return (...args: unknown[]) => invokeSkiaMember(prop, nestedProp, args);
      },
      apply(_target, _thisArg, args) {
        return invokeSkiaMember(prop, undefined, args);
      },
    },
  );
}

/**
 * Sustituye Skia.web.js: el export estático `JsiSkApi(global.CanvasKit)` queda
 * fijado en la primera importación (a menudo con CanvasKit undefined en web).
 */
export const Skia = new Proxy({} as SkiaWebApi, {
  get(_target, prop) {
    const api = getSkiaWebApi();
    if (api) {
      return readSkiaMember(api, prop);
    }
    return createDeferredSkiaValue(prop);
  },
});