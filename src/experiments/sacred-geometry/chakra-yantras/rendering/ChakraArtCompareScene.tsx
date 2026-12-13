import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  ART_CONCEPT_LABELS,
  getArtConceptImage,
  MULADHARA_ART_CONCEPT_IDS,
  SVADHISTHANA_ART_COMPARE_IDS,
} from '../conceptAssets';
import type { ArtAssetKind, ArtConceptId, ChakraYantraId } from '../types';

type Props = {
  chakraId: ChakraYantraId;
  width: number;
  height: number;
  assetKind: ArtAssetKind;
  previewScale: number;
};

export function ChakraArtCompareScene({
  chakraId,
  width,
  height,
  assetKind,
  previewScale,
}: Props) {
  const kindLabel = assetKind === 'isolated' ? 'Símbolo aislado' : 'Referencia acabado';
  const thumb = (width - 32) * previewScale;
  const concepts: ArtConceptId[] =
    chakraId === 'svadhisthana' ? SVADHISTHANA_ART_COMPARE_IDS : MULADHARA_ART_CONCEPT_IDS;
  const header =
    chakraId === 'svadhisthana'
      ? `${kindLabel} — emblema vs maestro ILD2`
      : `${kindLabel} — conceptos A / B / C`;

  return (
    <View style={[styles.root, { width, height }]}>
      <Text style={styles.header}>{header}</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        {concepts.map((concept) => (
          <View key={concept} style={styles.card}>
            <Text style={styles.label}>{ART_CONCEPT_LABELS[concept]}</Text>
            <Image
              source={getArtConceptImage(chakraId, concept, assetKind)}
              style={{ width: thumb, height: thumb }}
              resizeMode="contain"
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#120608',
    flex: 1,
  },
  header: {
    color: '#c9a66b',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 20,
  },
  card: {
    alignItems: 'center',
    gap: 8,
  },
  label: {
    color: '#e8dcc8',
    fontSize: 13,
    fontWeight: '600',
  },
});