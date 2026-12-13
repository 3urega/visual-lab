import {
  Canvas,
  Fill,
  Group,
  ImageShader,
  Rect,
  Shader,
  rect,
  useImage,
} from '@shopify/react-native-skia';
import { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import { ModeChips } from './components/ModeChips';
import { TechComparePanel } from './components/TechComparePanel';
import {
  syncPaletteToShared,
  useHybridVisualAnimation,
} from './hooks/useHybridVisualAnimation';
import { useAppActive } from './hooks/useAppActive';
import { FILAMENT_TEXTURE, NEBULA_TEXTURE } from './textureAssets';
import type { HybridVisualEffectsParams, RenderMode } from './types';
import { useCosmicEffects } from './utils/compileCosmicEffects';
import type { Rgb } from './utils/hexToRgb';

const BACKDROP = '#050508';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function HybridVisualEffectsComponent({
  parameters,
  width,
  height,
  onParametersChange,
}: ExperimentComponentProps<HybridVisualEffectsParams>) {
  const effects = useCosmicEffects();
  const nebulaImage = useImage(NEBULA_TEXTURE);
  const filamentImage = useImage(FILAMENT_TEXTURE);
  const appActive = useAppActive();

  const orbSize = useMemo(
    () => Math.floor(Math.min(width, height) * 0.78),
    [width, height],
  );
  const translateX = (width - orbSize) * 0.5;
  const translateY = (height - orbSize) * 0.5;
  const sampleRect = useMemo(() => rect(0, 0, orbSize, orbSize), [orbSize]);

  const speedSv = useSharedValue(parameters.speed);
  const energySv = useSharedValue(parameters.energyIntensity);
  const colorIntensitySv = useSharedValue(parameters.colorIntensity);
  const glowSv = useSharedValue(parameters.glow);
  const distortionSv = useSharedValue(parameters.distortion);
  const particleDensitySv = useSharedValue(parameters.particleDensity);
  const noiseScaleSv = useSharedValue(parameters.noiseScale);
  const turbulenceSv = useSharedValue(parameters.turbulence);
  const fbmOctavesSv = useSharedValue(parameters.fbmOctaves);
  const textureScaleSv = useSharedValue(parameters.textureScale);
  const textureContrastSv = useSharedValue(parameters.textureContrast);
  const textureBlendSv = useSharedValue(parameters.textureBlend);
  const textureMotionSv = useSharedValue(parameters.textureMotion);
  const textureInfluenceSv = useSharedValue(parameters.textureInfluence);
  const proceduralInfluenceSv = useSharedValue(parameters.proceduralInfluence);
  const layerBlendSv = useSharedValue(parameters.layerBlend);
  const surfaceDetailSv = useSharedValue(parameters.surfaceDetail);

  const color1Sv = useSharedValue<Rgb>([0.2, 0.1, 0.4]);
  const color2Sv = useSharedValue<Rgb>([0.4, 0.2, 0.8]);
  const color3Sv = useSharedValue<Rgb>([0.8, 0.2, 0.9]);
  const color4Sv = useSharedValue<Rgb>([1, 1, 1]);

  useEffect(() => {
    speedSv.value = parameters.speed;
    energySv.value = parameters.energyIntensity;
    colorIntensitySv.value = parameters.colorIntensity;
    glowSv.value = parameters.glow;
    distortionSv.value = parameters.distortion;
    particleDensitySv.value = parameters.particleDensity;
    noiseScaleSv.value = parameters.noiseScale;
    turbulenceSv.value = parameters.turbulence;
    fbmOctavesSv.value = clamp(Math.round(parameters.fbmOctaves), 3, 5);
    textureScaleSv.value = parameters.textureScale;
    textureContrastSv.value = parameters.textureContrast;
    textureBlendSv.value = parameters.textureBlend;
    textureMotionSv.value = parameters.textureMotion;
    textureInfluenceSv.value = parameters.textureInfluence;
    proceduralInfluenceSv.value = parameters.proceduralInfluence;
    layerBlendSv.value = parameters.layerBlend;
    surfaceDetailSv.value = parameters.surfaceDetail;
    syncPaletteToShared(
      parameters.paletteColor1,
      parameters.paletteColor2,
      parameters.paletteColor3,
      parameters.paletteColor4,
      color1Sv,
      color2Sv,
      color3Sv,
      color4Sv,
    );
  }, [
    parameters,
    speedSv,
    energySv,
    colorIntensitySv,
    glowSv,
    distortionSv,
    particleDensitySv,
    noiseScaleSv,
    turbulenceSv,
    fbmOctavesSv,
    textureScaleSv,
    textureContrastSv,
    textureBlendSv,
    textureMotionSv,
    textureInfluenceSv,
    proceduralInfluenceSv,
    layerBlendSv,
    surfaceDetailSv,
    color1Sv,
    color2Sv,
    color3Sv,
    color4Sv,
  ]);

  const mode = parameters.renderMode;
  const activeEffect =
    mode === 'procedural'
      ? effects.procedural
      : mode === 'textured'
        ? effects.textured
        : effects.hybrid;

  const texturesReady = Boolean(nebulaImage && filamentImage);
  const shaderReady =
    Boolean(activeEffect) &&
    orbSize > 0 &&
    (mode === 'procedural' || texturesReady);

  const running = appActive && !parameters.paused && shaderReady;

  const uniforms = useHybridVisualAnimation({
    orbSize,
    speedSv,
    energySv,
    colorIntensitySv,
    glowSv,
    distortionSv,
    particleDensitySv,
    noiseScaleSv,
    turbulenceSv,
    fbmOctavesSv,
    textureScaleSv,
    textureContrastSv,
    textureBlendSv,
    textureMotionSv,
    textureInfluenceSv,
    proceduralInfluenceSv,
    layerBlendSv,
    surfaceDetailSv,
    color1Sv,
    color2Sv,
    color3Sv,
    color4Sv,
    running,
  });

  const setMode = (next: RenderMode) => {
    onParametersChange?.({ renderMode: next });
  };

  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <View style={styles.root}>
      <ModeChips active={mode} onSelect={setMode} />
      <TechComparePanel mode={mode} />
      <Canvas style={{ flex: 1, width, height }}>
        <Fill color={BACKDROP} />
        {shaderReady && activeEffect ? (
          <Group transform={[{ translateX }, { translateY }]}>
            <Rect x={0} y={0} width={orbSize} height={orbSize}>
              {mode === 'procedural' ? (
                <Shader source={activeEffect} uniforms={uniforms} />
              ) : (
                <Shader source={activeEffect} uniforms={uniforms}>
                  <ImageShader image={nebulaImage!} fit="cover" rect={sampleRect} />
                  <ImageShader image={filamentImage!} fit="cover" rect={sampleRect} />
                </Shader>
              )}
            </Rect>
          </Group>
        ) : null}
      </Canvas>
      {!shaderReady && __DEV__ ? (
        <View style={styles.compileHint} pointerEvents="none">
          <Text style={styles.compileText}>
            {mode !== 'procedural' && !texturesReady
              ? 'Cargando texturas…'
              : 'Compilando shader…'}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BACKDROP,
  },
  compileHint: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compileText: {
    color: '#8a93a8',
    fontSize: 13,
  },
});