import {
  Canvas,
  Fill,
  Group,
  Rect,
  Shader,
} from '@shopify/react-native-skia';
import { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';
import { theme } from '@/theme';

import {
  syncPaletteToShared,
  useEnergyOrbAnimation,
} from './hooks/useEnergyOrbAnimation';
import { useAppActive } from './hooks/useAppActive';
import type { EnergyOrbParams } from './types';
import { useEnergyOrbRuntimeEffect } from './utils/compileEnergyOrbEffect';
import type { Rgb } from './utils/hexToRgb';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function EnergyOrbComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<EnergyOrbParams>) {
  const effect = useEnergyOrbRuntimeEffect();
  const appActive = useAppActive();

  const orbSize = useMemo(
    () => Math.floor(Math.min(width, height) * 0.78),
    [width, height],
  );
  const translateX = (width - orbSize) * 0.5;
  const translateY = (height - orbSize) * 0.5;

  const speedSv = useSharedValue(parameters.speed);
  const wobbleSv = useSharedValue(parameters.wobbleSpeed);
  const intensitySv = useSharedValue(clamp(parameters.distortionIntensity, 0, 1));
  const noiseScaleSv = useSharedValue(clamp(parameters.noiseScale, 0.2, 2.5));
  const innerRadiusSv = useSharedValue(clamp(parameters.innerRadius, 0.15, 0.85));
  const glowSv = useSharedValue(clamp(parameters.glowIntensity, 0, 2));
  const breathingSv = useSharedValue(clamp(parameters.breathingIntensity, 0, 1));
  const pausedSv = useSharedValue(parameters.paused);
  const pulseSv = useSharedValue(0);

  const color1Sv = useSharedValue<Rgb>([0, 1, 0.6]);
  const color2Sv = useSharedValue<Rgb>([0, 0.25, 1]);
  const color3Sv = useSharedValue<Rgb>([0.5, 0, 1]);
  const interiorFillSv = useSharedValue(parameters.interiorFill);
  const interiorModeSv = useSharedValue(parameters.interiorMode);
  const nebulaScaleSv = useSharedValue(parameters.nebulaScale);
  const nebulaTurbulenceSv = useSharedValue(parameters.nebulaTurbulence);
  const interiorMotionSv = useSharedValue(parameters.interiorMotion);
  const solarGranulationSv = useSharedValue(parameters.solarGranulation);
  const solarFlareIntensitySv = useSharedValue(parameters.solarFlareIntensity);
  const solarCoronaBoostSv = useSharedValue(parameters.solarCoronaBoost);

  useEffect(() => {
    speedSv.value = parameters.speed;
    wobbleSv.value = parameters.wobbleSpeed;
    intensitySv.value = clamp(parameters.distortionIntensity, 0, 1);
    noiseScaleSv.value = clamp(parameters.noiseScale, 0.2, 2.5);
    innerRadiusSv.value = clamp(parameters.innerRadius, 0.15, 0.85);
    glowSv.value = clamp(parameters.glowIntensity, 0, 2);
    breathingSv.value = clamp(parameters.breathingIntensity, 0, 1);
    pausedSv.value = parameters.paused;
    interiorFillSv.value = parameters.interiorFill;
    interiorModeSv.value = parameters.interiorMode;
    nebulaScaleSv.value = parameters.nebulaScale;
    nebulaTurbulenceSv.value = parameters.nebulaTurbulence;
    interiorMotionSv.value = parameters.interiorMotion;
    solarGranulationSv.value = parameters.solarGranulation;
    solarFlareIntensitySv.value = parameters.solarFlareIntensity;
    solarCoronaBoostSv.value = parameters.solarCoronaBoost;
    syncPaletteToShared(
      parameters.paletteColor1,
      parameters.paletteColor2,
      parameters.paletteColor3,
      color1Sv,
      color2Sv,
      color3Sv,
    );
  }, [
    parameters,
    speedSv,
    wobbleSv,
    intensitySv,
    noiseScaleSv,
    innerRadiusSv,
    glowSv,
    breathingSv,
    pausedSv,
    color1Sv,
    color2Sv,
    color3Sv,
    interiorFillSv,
    interiorModeSv,
    nebulaScaleSv,
    nebulaTurbulenceSv,
    interiorMotionSv,
    solarGranulationSv,
    solarFlareIntensitySv,
    solarCoronaBoostSv,
  ]);

  const running = appActive && !parameters.paused && effect !== null && orbSize > 0;

  const uniforms = useEnergyOrbAnimation({
    orbSize,
    speedSv,
    wobbleSv,
    intensitySv,
    noiseScaleSv,
    innerRadiusSv,
    glowSv,
    breathingSv,
    color1Sv,
    color2Sv,
    color3Sv,
    pulseSv,
    interiorFillSv,
    interiorModeSv,
    nebulaScaleSv,
    nebulaTurbulenceSv,
    interiorMotionSv,
    solarGranulationSv,
    solarFlareIntensitySv,
    solarCoronaBoostSv,
    running,
  });

  const tap = useMemo(
    () =>
      Gesture.Tap().onStart(() => {
        pulseSv.value = 1;
      }),
    [pulseSv],
  );

  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <GestureDetector gesture={tap}>
      <View style={styles.root}>
        <Canvas style={{ flex: 1, width, height }}>
          <Fill color="#050508" />
          {effect ? (
            <Group transform={[{ translateX }, { translateY }]}>
              <Rect x={0} y={0} width={orbSize} height={orbSize}>
                <Shader source={effect} uniforms={uniforms} />
              </Rect>
            </Group>
          ) : null}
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
  },
  compileHint: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compileText: {
    color: theme.colors.textMuted,
    fontSize: 13,
  },
});