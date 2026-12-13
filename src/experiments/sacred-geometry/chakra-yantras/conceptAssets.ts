/* eslint-disable @typescript-eslint/no-require-imports */
import type { ImageSourcePropType } from 'react-native';

export type ArtConceptId = 'a' | 'b' | 'c' | 'c2';

export type ArtAssetKind = 'isolated' | 'ambient';

export const ART_CONCEPT_LABELS: Record<ArtConceptId, string> = {
  a: 'A — loto orgánico',
  b: 'B — yantra ornamental',
  c: 'C — loto ceremonial',
  c2: 'C2 — refinamiento (ILD2)',
};

const ISOLATED: Record<ArtConceptId, ImageSourcePropType> = {
  a: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-a-isolated.jpg'),
  b: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-b-isolated.jpg'),
  c: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c-isolated.jpg'),
  c2: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg'),
};

const AMBIENT: Partial<Record<ArtConceptId, ImageSourcePropType>> = {
  a: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-a-ambient.jpg'),
  b: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-b-ambient.jpg'),
  c: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c-ambient.jpg'),
};

export const ART_CONCEPT_IDS: ArtConceptId[] = ['a', 'b', 'c'];

export function getArtConceptImage(concept: ArtConceptId, kind: ArtAssetKind): ImageSourcePropType {
  if (kind === 'isolated') {
    return ISOLATED[concept];
  }
  const ambient = AMBIENT[concept];
  if (!ambient) {
    return ISOLATED[concept];
  }
  return ambient;
}