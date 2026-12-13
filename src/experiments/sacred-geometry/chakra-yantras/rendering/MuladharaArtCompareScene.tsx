import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  ART_CONCEPT_IDS,
  ART_CONCEPT_LABELS,
  getArtConceptImage,
  type ArtAssetKind,
} from '../conceptAssets';

type Props = {
  width: number;
  height: number;
  assetKind: ArtAssetKind;
  previewScale: number;
};

export function MuladharaArtCompareScene({ width, height, assetKind, previewScale }: Props) {
  const kindLabel = assetKind === 'isolated' ? 'Símbolo aislado' : 'Referencia acabado';
  const thumb = (width - 32) * previewScale;

  return (
    <View style={[styles.root, { width, height }]}>
      <Text style={styles.header}>{kindLabel} — conceptos A / B / C</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        {ART_CONCEPT_IDS.map((concept) => (
          <View key={concept} style={styles.card}>
            <Text style={styles.label}>{ART_CONCEPT_LABELS[concept]}</Text>
            <Image
              source={getArtConceptImage(concept, assetKind)}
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
  },
  header: {
    color: '#c9a66b',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 10,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 20,
    alignItems: 'center',
  },
  card: {
    alignItems: 'center',
    gap: 8,
  },
  label: {
    color: '#e8d4b8',
    fontSize: 12,
    fontWeight: '600',
  },
});