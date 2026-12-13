import type { SkPaint } from '@shopify/react-native-skia';

/** Reservado para capas de bloom / blur compuesto en fase de iluminación. */
export type GlowLayerConfig = {
  intensity: number;
  primaryColor: string;
  goldColor: string;
};

export function describeGlowPasses(_config: GlowLayerConfig): SkPaint[] {
  return [];
}