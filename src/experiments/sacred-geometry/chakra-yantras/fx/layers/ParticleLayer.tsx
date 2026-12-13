import { Group, Rect, Shader } from '@shopify/react-native-skia';
import type { Uniforms } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';

import { useSkiaRuntimeEffect } from '@/core/skia/runtimeEffect';

import { MULADHARA_PARTICLES_SKSL } from '../shaders/muladharaParticles.sksl';

type Props = {
  width: number;
  height: number;
  particleDensity: number;
  uniforms: SharedValue<Uniforms>;
};

/** FX-03 — motas orbitales (shader fullscreen). */
export function ParticleLayer({ width, height, particleDensity, uniforms }: Props) {
  const effect = useSkiaRuntimeEffect(MULADHARA_PARTICLES_SKSL, 'muladhara-particles');

  if (particleDensity <= 0.01 || !effect || width <= 0 || height <= 0) {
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