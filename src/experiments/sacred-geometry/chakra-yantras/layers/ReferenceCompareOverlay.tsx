import { Canvas, Image, Rect, useImage } from '@shopify/react-native-skia';
import { StyleSheet, View } from 'react-native';

import { useCanvasKitReady } from '@/core/skia/canvasKitReady';

import { SEVEN_CHAKRAS_LINEUP_REFERENCE } from '../referenceAssets';

type Props = {
  width: number;
  height: number;
  referenceOpacity: number;
};

/** Composición explícita: lineup de siete chakras. No usar para evaluar geometría Muladhara. */
export function ReferenceCompareOverlay({ width, height, referenceOpacity }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const image = useImage(canvasKitReady ? SEVEN_CHAKRAS_LINEUP_REFERENCE : null);

  if (!canvasKitReady || !image || width <= 0 || height <= 0) {
    return null;
  }

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Canvas style={{ width, height }}>
        <Image
          image={image}
          x={0}
          y={0}
          width={width}
          height={height}
          fit="cover"
          opacity={referenceOpacity}
        />
        <Rect x={0} y={0} width={width} height={height} color="rgba(0,0,0,0.15)" />
      </Canvas>
    </View>
  );
}