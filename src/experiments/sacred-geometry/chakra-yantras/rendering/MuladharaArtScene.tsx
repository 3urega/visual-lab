import { Image, StyleSheet, Text, View } from 'react-native';

import {
  ART_CONCEPT_LABELS,
  getArtConceptImage,
  type ArtAssetKind,
  type ArtConceptId,
} from '../conceptAssets';

type Props = {
  width: number;
  height: number;
  concept: ArtConceptId;
  assetKind: ArtAssetKind;
  previewScale: number;
};

export function MuladharaArtScene({ width, height, concept, assetKind, previewScale }: Props) {
  const source = getArtConceptImage(concept, assetKind);
  const maxSide = Math.min(width, height) * 0.92 * previewScale;
  const kindLabel = assetKind === 'isolated' ? 'Símbolo aislado' : 'Referencia acabado';

  return (
    <View style={[styles.root, { width, height }]}>
      <Text style={styles.caption}>
        {ART_CONCEPT_LABELS[concept]} · {kindLabel}
      </Text>
      <View style={styles.frame}>
        <Image source={source} style={{ width: maxSide, height: maxSide }} resizeMode="contain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#120608',
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    position: 'absolute',
    top: 12,
    color: '#c9a66b',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  frame: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});