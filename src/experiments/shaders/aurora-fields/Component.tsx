import { Canvas, Fill, Shader } from '@shopify/react-native-skia';
import { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import {
  syncPaletteToShared,
  useAuroraFieldsAnimation,
} from './hooks/useAuroraFieldsAnimation';
import { useAppActive } from './hooks/useAppActive';
import type { AuroraFieldsParams } from './types';
import { useAuroraFieldsRuntimeEffect } from './utils/compileAuroraFieldsEffect';
import type { Rgb } from './utils/hexToRgb';

const BACKDROP = '#050508';
const MAX_VIEW_OFFSET = 0.35;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function AuroraFieldsComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<AuroraFieldsParams>) {
  const effect = useAuroraFieldsRuntimeEffect();
  const appActive = useAppActive();

  const speedSv = useSharedValue(parameters.speed);
  const intensitySv = useSharedValue(parameters.intensity);
  const layersSv = useSharedValue(parameters.layers);
  const wavinessSv = useSharedValue(parameters.waviness);
  const turbulenceSv = useSharedValue(parameters.turbulence);
  const glowSv = useSharedValue(parameters.glow);
  const heightSv = useSharedValue(parameters.height);
  const viewOffsetSv = useSharedValue(0);
  const panStartSv = useSharedValue(0);

  const color1Sv = useSharedValue<Rgb>([0, 1, 0.6]);
  const color2Sv = useSharedValue<Rgb>([0, 0.5, 1]);
  const color3Sv = useSharedValue<Rgb>([0.5, 0, 1]);
  const color4Sv = useSharedValue<Rgb>([1, 1, 1]);

  useEffect(() => {
    speedSv.value = parameters.speed;
    intensitySv.value = parameters.intensity;
    layersSv.value = clamp(Math.round(parameters.layers), 3, 9);
    wavinessSv.value = parameters.waviness;
    turbulenceSv.value = parameters.turbulence;
    glowSv.value = parameters.glow;
    heightSv.value = parameters.height;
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
    intensitySv,
    layersSv,
    wavinessSv,
    turbulenceSv,
    glowSv,
    heightSv,
    color1Sv,
    color2Sv,
    color3Sv,
    color4Sv,
  ]);

  const running =
    appActive && !parameters.paused && effect !== null && width > 0 && height > 0;

  const uniforms = useAuroraFieldsAnimation({
    width,
    height,
    speedSv,
    intensitySv,
    layersSv,
    wavinessSv,
    turbulenceSv,
    glowSv,
    heightSv,
    viewOffsetSv,
    color1Sv,
    color2Sv,
    color3Sv,
    color4Sv,
    running,
  });

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .onStart(() => {
          panStartSv.value = viewOffsetSv.value;
        })
        .onUpdate((event) => {
          const delta = event.translationY / height;
          viewOffsetSv.value = clamp(
            panStartSv.value + delta,
            0,
            MAX_VIEW_OFFSET,
          );
        }),
    [height, panStartSv, viewOffsetSv],
  );

  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <GestureDetector gesture={pan}>
      <View style={styles.root}>
        <Canvas style={{ flex: 1, width, height }}>
          <Fill color={BACKDROP}>
            {effect ? <Shader source={effect} uniforms={uniforms} /> : null}
          </Fill>
        </Canvas>
        {!effect && __DEV__ ? (
          <View style={styles.compileHint} pointerEvents="none">
            <Text style={styles.compileText}>Compilando shader…</Text>
          </View>
        ) : null}
      </View>
    </GestureDetector>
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