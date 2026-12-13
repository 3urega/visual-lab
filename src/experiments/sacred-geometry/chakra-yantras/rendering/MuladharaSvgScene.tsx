import { StyleSheet, View } from 'react-native';

import { getMuladharaSvgComponent } from '../geometry/muladhara/loadVariantSvg';
import type { SvgVariantId } from '../types';

type Props = {
  width: number;
  height: number;
  variant: SvgVariantId;
  previewScale: number;
};

const VIEWBOX = 512;

export function MuladharaSvgScene({ width, height, variant, previewScale }: Props) {
  const SvgComponent = getMuladharaSvgComponent(variant);
  const base = Math.min(width, height) * 0.92;
  const size = base * previewScale;
  const offsetX = (width - size) / 2;
  const offsetY = (height - size) / 2;

  return (
    <View style={[styles.root, { width, height }]}>
      <View style={{ position: 'absolute', left: offsetX, top: offsetY, width: size, height: size }}>
        <SvgComponent width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#120608',
  },
});