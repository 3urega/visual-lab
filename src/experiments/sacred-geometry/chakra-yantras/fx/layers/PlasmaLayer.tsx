import { Group, Rect, Shader } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import type { Uniforms } from '@shopify/react-native-skia';

import { useSkiaRuntimeEffect } from '@/core/skia/runtimeEffect';

import { MULADHARA_PLASMA_SKSL } from '../shaders/muladharaPlasma.sksl';
import type { ArtworkLayout } from '../muladharaArtworkLayout';

type Props = {
  width: number;
  height: number;
  layout: ArtworkLayout;
  plasmaIntensity: number;
  uniforms: SharedValue<Uniforms>;
};

/** FX-02 — filamentos energéticos (shader); complementa la ilustración. */
export function PlasmaLayer({
  width,
  height,
  layout,
  plasmaIntensity,
  uniforms,
}: Props) {
  const effect = useSkiaRuntimeEffect(MULADHARA_PLASMA_SKSL, 'muladhara-plasma');

  if (plasmaIntensity <= 0.01 || !effect || width <= 0 || height <= 0) {
    return null;
  }

  return (
    <Group>
      <Rect x={0} y={0} width={width} height={height}>
        <Shader source={effect} uniforms={uniforms} />
      </Rect>
    </Group>
  );
}