import {
  Canvas,
  Fill,
  ImageShader,
  rect,
  Shader,
  vec,
} from '@shopify/react-native-skia';
import { useEffect, useMemo } from 'react';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useDerivedValue, useSharedValue } from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import { RefractionBackdrop } from './layers/RefractionBackdrop';
import type { LiquidGlassLensParams } from './types';
import { buildBackdropImage } from './utils/buildBackdropImage';
import { useLiquidGlassRuntimeEffect } from './utils/compileLiquidGlassEffect';

function clamp(value: number, min: number, max: number) {
  'worklet';
  return Math.min(max, Math.max(min, value));
}

export function LiquidGlassLensComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<LiquidGlassLensParams>) {
  const effect = useLiquidGlassRuntimeEffect();
  const backdropImage = useMemo(
    () => buildBackdropImage(width, height),
    [width, height],
  );
  const imageRect = useMemo(() => rect(0, 0, width, height), [width, height]);

  const lensX = useSharedValue(width * 0.5);
  const lensY = useSharedValue(height * 0.5);
  const canvasW = useSharedValue(width);
  const canvasH = useSharedValue(height);

  const lensRadiusSv = useSharedValue(parameters.lensRadius);
  const refractionSv = useSharedValue(parameters.refractionIntensity);
  const magnificationSv = useSharedValue(parameters.magnification);
  const blurSv = useSharedValue(parameters.blurIntensity);
  const chromaticSv = useSharedValue(parameters.chromaticAberration);
  const edgeGlowSv = useSharedValue(parameters.edgeGlow);
  const specularSv = useSharedValue(parameters.specularIntensity);

  useEffect(() => {
    canvasW.value = width;
    canvasH.value = height;
    if (width > 0 && height > 0) {
      const r = parameters.lensRadius;
      lensX.value = clamp(lensX.value, r, Math.max(r, width - r));
      lensY.value = clamp(lensY.value, r, Math.max(r, height - r));
      if (lensX.value === 0 && lensY.value === 0) {
        lensX.value = width * 0.5;
        lensY.value = height * 0.5;
      }
    }
  }, [width, height, parameters.lensRadius, canvasW, canvasH, lensX, lensY]);

  useEffect(() => {
    lensRadiusSv.value = parameters.lensRadius;
    refractionSv.value = parameters.refractionIntensity;
    magnificationSv.value = parameters.magnification;
    blurSv.value = parameters.blurIntensity;
    chromaticSv.value = parameters.chromaticAberration;
    edgeGlowSv.value = parameters.edgeGlow;
    specularSv.value = parameters.specularIntensity;
  }, [parameters, lensRadiusSv, refractionSv, magnificationSv, blurSv, chromaticSv, edgeGlowSv, specularSv]);

  const pan = useMemo(
    () =>
      Gesture.Pan().onUpdate((event) => {
        const r = lensRadiusSv.value;
        lensX.value = clamp(event.x, r, canvasW.value - r);
        lensY.value = clamp(event.y, r, canvasH.value - r);
      }),
    [lensX, lensY, lensRadiusSv, canvasW, canvasH],
  );

  const uniforms = useDerivedValue(() => {
    const r = lensRadiusSv.value;
    const d = r * 2;
    return {
      iResolution: vec(width, height),
      iMouse: vec(lensX.value, lensY.value),
      glassDimensions: vec(d, d),
      refractionIntensity: refractionSv.value,
      magnification: magnificationSv.value,
      blurIntensity: blurSv.value,
      chromaticAberration: chromaticSv.value,
      edgeGlow: edgeGlowSv.value,
      specularIntensity: specularSv.value,
    };
  }, [
    width,
    height,
    lensX,
    lensY,
    lensRadiusSv,
    refractionSv,
    magnificationSv,
    blurSv,
    chromaticSv,
    edgeGlowSv,
    specularSv,
  ]);

  if (width <= 0 || height <= 0) {
    return null;
  }

  const shaderReady = Boolean(effect && backdropImage);

  return (
    <GestureDetector gesture={pan}>
      <Canvas style={{ flex: 1, width, height }}>
        {shaderReady ? (
          <Fill>
            <Shader source={effect!} uniforms={uniforms}>
              <ImageShader image={backdropImage!} fit="cover" rect={imageRect} />
            </Shader>
          </Fill>
        ) : (
          <RefractionBackdrop width={width} height={height} />
        )}
      </Canvas>
    </GestureDetector>
  );
}