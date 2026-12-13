import { StyleSheet, Text, View } from 'react-native';

import {
  getMuladharaCompareVariants,
  getMuladharaSvgComponent,
  MULADHARA_SVG_LABELS,
} from '../geometry/muladhara/loadVariantSvg';
import type { SvgCompareSet } from '../types';

type Props = {
  width: number;
  height: number;
  previewScale: number;
  compareSet: SvgCompareSet;
};

const VIEWBOX = 512;

export function MuladharaSvgCompareScene({
  width,
  height,
  previewScale,
  compareSet,
}: Props) {
  const variants = getMuladharaCompareVariants(compareSet);
  const isWide = width >= 640;
  const columns = isWide ? 3 : 1;
  const gap = 8;
  const labelH = 22;
  const cellW = isWide ? (width - gap * (columns + 1)) / columns : width - gap * 2;
  const cellH = isWide
    ? height - gap * 2 - labelH
    : (height - gap * (variants.length + 1) - labelH * variants.length) / variants.length;

  return (
    <View style={[styles.root, { width, height }]}>
      <View
        style={[
          styles.grid,
          isWide
            ? { flexDirection: 'row', flexWrap: 'nowrap', padding: gap, gap }
            : { flexDirection: 'column', padding: gap, gap },
        ]}>
        {variants.map((variant) => {
          const SvgComponent = getMuladharaSvgComponent(variant);
          const draw = Math.min(cellW, cellH) * 0.92 * previewScale;
          return (
            <View key={variant} style={{ width: cellW, height: cellH + labelH }}>
              <Text style={styles.label}>{MULADHARA_SVG_LABELS[variant]}</Text>
              <View style={[styles.cell, { height: cellH }]}>
                <SvgComponent width={draw} height={draw} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#120608',
  },
  grid: {
    flex: 1,
  },
  label: {
    color: '#c9a66b',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});