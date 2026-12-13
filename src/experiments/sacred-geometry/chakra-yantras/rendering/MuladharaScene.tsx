import {
  Blur,
  Canvas,
  Circle,
  Group,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  vec,
} from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { Platform } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import { useCanvasKitReady } from '@/core/skia/canvasKitReady';

import {
  computeMuladharaLayout,
  MULADHARA_PETAL_ROTATIONS,
} from '../geometry/muladharaLayout';
import type { ChakraYantrasParams } from '../types';

type Props = {
  width: number;
  height: number;
  parameters: ChakraYantrasParams;
  breathPhase: SharedValue<number>;
};

const useAnimatedSkiaOnWeb = Platform.OS !== 'web';

export function MuladharaScene({ width, height, parameters, breathPhase }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const minDim = Math.min(width, height);
  const cx = width / 2;
  const cy = height / 2;
  const scale = minDim * parameters.geometryScale;
  const geometryOnly = parameters.geometryOnly;

  const layout = useMemo(
    () =>
      computeMuladharaLayout({
        cx,
        cy,
        scale,
        petalLength: parameters.petalLength,
        squareSize: parameters.squareSize,
        ringThickness: parameters.ringThickness,
      }),
    [cx, cy, scale, parameters.petalLength, parameters.squareSize, parameters.ringThickness],
  );

  const glowRadiusAnimated = useDerivedValue(() => {
    const breath = breathPhase.value;
    return layout.outerRingRadius * (1.05 + breath * 0.08);
  });

  const coreOpacityAnimated = useDerivedValue(() => 0.75 + breathPhase.value * 0.15);

  const glowRadiusStatic = layout.outerRingRadius * 1.09;
  const coreOpacityStatic = 0.82;
  const glowRadius = useAnimatedSkiaOnWeb ? glowRadiusAnimated : glowRadiusStatic;
  const coreOpacity = useAnimatedSkiaOnWeb ? coreOpacityAnimated : coreOpacityStatic;

  if (!canvasKitReady) {
    return null;
  }

  if (geometryOnly) {
    const line = parameters.primaryColor;
    const strokeW = Math.max(1.5, scale * 0.0035);

    return (
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color="#120608" />

        <Group>
          {MULADHARA_PETAL_ROTATIONS.map((rotate) => (
            <Group
              key={rotate}
              transform={[{ translateX: cx }, { translateY: cy }, { rotate }]}>
              <Path
                path={layout.lotusPetalLocal}
                style="stroke"
                strokeWidth={strokeW}
                color={line}
              />
            </Group>
          ))}

          <Circle
            cx={cx}
            cy={cy}
            r={layout.diskRadius}
            style="stroke"
            strokeWidth={strokeW}
            color={line}
          />

          <Circle
            cx={cx}
            cy={cy}
            r={layout.outerRingRadius}
            style="stroke"
            strokeWidth={strokeW}
            color={line}
          />
          <Circle
            cx={cx}
            cy={cy}
            r={layout.innerRingRadius}
            style="stroke"
            strokeWidth={strokeW}
            color={line}
          />

          <Path
            path={layout.trianglePath}
            style="stroke"
            strokeWidth={strokeW}
            color={line}
          />
          <Path
            path={layout.squarePath}
            style="stroke"
            strokeWidth={strokeW}
            color={line}
          />
          <Circle
            cx={cx}
            cy={cy}
            r={layout.binduRadius}
            style="stroke"
            strokeWidth={strokeW * 0.85}
            color={line}
          />
        </Group>
      </Canvas>
    );
  }

  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(width, height)}
          colors={['#120608', '#1a0a0c', '#0a0610']}
        />
      </Rect>

      <Group>
        <Circle cx={cx} cy={cy} r={layout.outerRingRadius * 1.35} opacity={0.35}>
          <RadialGradient
            c={vec(cx, cy)}
            r={layout.outerRingRadius * 1.35}
            colors={[parameters.primaryColor, 'transparent']}
          />
          <Blur blur={parameters.glowIntensity} />
        </Circle>

        <Circle cx={cx} cy={cy} r={glowRadius} opacity={0.2}>
          <RadialGradient
            c={vec(cx, cy)}
            r={glowRadius}
            colors={[parameters.goldColor, 'transparent']}
          />
          <Blur blur={parameters.glowIntensity * 0.65} />
        </Circle>

        {MULADHARA_PETAL_ROTATIONS.map((rotate) => (
          <Group key={rotate} transform={[{ translateX: cx }, { translateY: cy }, { rotate }]}>
            <Path
              path={layout.lotusPetalLocal}
              style="fill"
              color={parameters.primaryColor}
              opacity={0.55}
            />
          </Group>
        ))}

        <Circle
          cx={cx}
          cy={cy}
          r={layout.diskRadius}
          style="fill"
          color={parameters.primaryColor}
          opacity={0.82}
        />

        <Circle
          cx={cx}
          cy={cy}
          r={layout.outerRingRadius}
          style="stroke"
          strokeWidth={2}
          color={parameters.goldColor}
          opacity={0.85}
        />
        <Circle
          cx={cx}
          cy={cy}
          r={layout.innerRingRadius}
          style="stroke"
          strokeWidth={1.5}
          color={parameters.goldColor}
          opacity={0.65}
        />

        <Path
          path={layout.trianglePath}
          style="fill"
          color={parameters.primaryColor}
          opacity={0.35}
        />
        <Path
          path={layout.squarePath}
          style="stroke"
          strokeWidth={2}
          color={parameters.goldColor}
          opacity={coreOpacity}
        />
        <Circle cx={cx} cy={cy} r={layout.binduRadius} color={parameters.goldColor} opacity={0.9} />
      </Group>
    </Canvas>
  );
}