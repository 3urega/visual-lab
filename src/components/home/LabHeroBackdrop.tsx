import { Canvas, Fill, LinearGradient, Rect, Shader, vec } from '@shopify/react-native-skia';
import { StyleSheet, View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import { useCanvasKitReady } from '@/core/skia/canvasKitReady';

import { useAppActive } from './hooks/useAppActive';
import { useLabObservatoryAnimation } from './useLabObservatoryAnimation';
import { useLabObservatoryRuntimeEffect } from './compileLabObservatoryEffect';

const BACKDROP = '#06080f';

type Props = {
  width: number;
  height: number;
  focalXSv: SharedValue<number>;
  focalYSv: SharedValue<number>;
};

export function LabHeroBackdrop({ width, height, focalXSv, focalYSv }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const effect = useLabObservatoryRuntimeEffect();
  const appActive = useAppActive();
  const running = appActive && effect !== null && width > 0 && height > 0;

  const uniforms = useLabObservatoryAnimation({
    width,
    height,
    focalXSv,
    focalYSv,
    running,
  });

  if (width <= 0 || height <= 0 || !canvasKitReady) {
    return null;
  }

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Canvas style={{ width, height }}>
        {effect ? (
          <Fill color={BACKDROP}>
            <Shader source={effect} uniforms={uniforms} />
          </Fill>
        ) : (
          <Rect x={0} y={0} width={width} height={height}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(width, height)}
              colors={['#06080f', '#0d1830', '#1a1040', '#06080f']}
            />
          </Rect>
        )}
      </Canvas>
    </View>
  );
}