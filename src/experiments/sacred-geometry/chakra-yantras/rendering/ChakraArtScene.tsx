import { Image, StyleSheet, Text, View } from 'react-native';

import {
  ART_CONCEPT_LABELS,
  getArtConceptImage,
} from '../conceptAssets';
import type { ArtAssetKind, ArtConceptId, ChakraYantraId } from '../types';

type Props = {
  chakraId: ChakraYantraId;
  width: number;
  height: number;
  concept: ArtConceptId;
  assetKind: ArtAssetKind;
  previewScale: number;
};

export function ChakraArtScene({
  chakraId,
  width,
  height,
  concept,
  assetKind,
  previewScale,
}: Props) {
  const source = getArtConceptImage(chakraId, concept, assetKind);
  const maxSide = Math.min(width, height) * 0.92 * previewScale;
  const kindLabel = assetKind === 'isolated' ? 'Símbolo aislado' : 'Referencia acabado';
  const program =
    chakraId === 'svadhisthana' ? 'Svadhisthana (CHAKRA-02)' : 'Muladhara (CHAKRA-01)';

  return (
    <View style={[styles.root, { width, height }]}>
      <Text style={styles.caption}>
        {program} · {ART_CONCEPT_LABELS[concept]} · {kindLabel}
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