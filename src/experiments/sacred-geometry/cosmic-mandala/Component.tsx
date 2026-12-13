import { Canvas, Group, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import {
  useDerivedValue,
  useSharedValue,
  withDecay,
} from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import { usePhaseClock } from './hooks/usePhaseClock';
import { AtmosphericGlow } from './layers/AtmosphericGlow';
import { CentralCore } from './layers/CentralCore';
import { FloralMandala } from './layers/FloralMandala';
import { OrbitalParticles } from './layers/OrbitalParticles';
import { RotatingRings } from './layers/RotatingRings';
import { resolvePalette } from './palettes';
import type { CosmicMandalaParams } from './types';
import { computeMandalaLayout } from './utils/mandalaLayout';

/** Fase 1: geometría floral estática; animación y capas orbitales en entrega posterior. */
const STATIC_GEOMETRY = true;

const MIN_SCALE = 0.65;
const MAX_SCALE = 1.85;

export function CosmicMandalaComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<CosmicMandalaParams>) {
  const layout = useMemo(
    () => computeMandalaLayout(width, height, parameters.geometryScale),
    [width, height, parameters.geometryScale],
  );
  const { cx, cy } = layout;
  const palette = useMemo(
    () => resolvePalette(parameters.colorPalette),
    [parameters.colorPalette],
  );

  const rotationPhase = usePhaseClock(
    STATIC_GEOMETRY ? 0 : parameters.rotationSpeed,
    26000,
  );
  const pulsePhase = usePhaseClock(STATIC_GEOMETRY ? 0 : parameters.pulseSpeed, 10000);
  const particlePhase = usePhaseClock(
    STATIC_GEOMETRY ? 0 : parameters.particleSpeed,
    16000,
  );

  const viewScale = useSharedValue(1);
  const viewRotation = useSharedValue(0);
  const panStartRotation = useSharedValue(0);
  const pinchStartScale = useSharedValue(1);

  const pan = Gesture.Pan()
    .onBegin(() => {
      panStartRotation.value = viewRotation.value;
    })
    .onUpdate((event) => {
      viewRotation.value = panStartRotation.value + event.translationX * 0.004;
    })
    .onEnd((event) => {
      viewRotation.value = withDecay({
        velocity: event.velocityX * 0.0004,
        clamp: [-Math.PI * 4, Math.PI * 4],
      });
    });

  const pinch = Gesture.Pinch()
    .onBegin(() => {
      pinchStartScale.value = viewScale.value;
    })
    .onUpdate((event) => {
      const next = pinchStartScale.value * event.scale;
      viewScale.value = Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
    });

  const composed = Gesture.Simultaneous(pan, pinch);

  const sceneTransform = useDerivedValue(() => [
    { rotate: viewRotation.value },
    { scale: viewScale.value },
  ]);

  void rotationPhase;
  void pulsePhase;
  void particlePhase;

  return (
    <GestureDetector gesture={composed}>
      <Canvas style={{ flex: 1, width, height }}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={[palette.backgroundTop, palette.backgroundBottom, '#000000']}
          />
        </Rect>

        {STATIC_GEOMETRY ? (
          <FloralMandala layout={layout} palette={palette} />
        ) : (
          <Group transform={sceneTransform} origin={vec(cx, cy)}>
            <>
              <AtmosphericGlow
                cx={cx}
                cy={cy}
                baseRadius={layout.rMax}
                palette={palette}
                parameters={parameters}
                pulsePhase={pulsePhase}
              />
              <RotatingRings
                cx={cx}
                cy={cy}
                baseRadius={layout.rMax}
                palette={palette}
                parameters={parameters}
                rotationPhase={rotationPhase}
              />
              <FloralMandala layout={layout} palette={palette} />
              <OrbitalParticles
                cx={cx}
                cy={cy}
                baseRadius={layout.rMax}
                palette={palette}
                parameters={parameters}
                particlePhase={particlePhase}
              />
              <CentralCore
                cx={cx}
                cy={cy}
                baseRadius={layout.rMax}
                palette={palette}
                parameters={parameters}
                pulsePhase={pulsePhase}
              />
            </>
          </Group>
        )}
      </Canvas>
    </GestureDetector>
  );
}