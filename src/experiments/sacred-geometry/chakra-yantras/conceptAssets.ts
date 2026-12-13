/* eslint-disable @typescript-eslint/no-require-imports */
import type { ImageSourcePropType } from 'react-native';

import type { ArtAssetKind, ArtConceptId, ChakraYantraId } from './types';

export const ART_CONCEPT_LABELS: Record<ArtConceptId, string> = {
  a: 'A — loto orgánico',
  b: 'B — yantra ornamental',
  c: 'C — loto ceremonial',
  c2: 'C2 — refinamiento (ILD2)',
  emblem: 'Emblema — referencia cliente',
  retouched: 'Maestro — retoque ILD2',
};

const MULADHARA_ISOLATED: Record<ArtConceptId, ImageSourcePropType> = {
  a: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-a-isolated.jpg'),
  b: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-b-isolated.jpg'),
  c: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c-isolated.jpg'),
  c2: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg'),
  emblem: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg'),
  retouched: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg'),
};

const MULADHARA_AMBIENT: Partial<Record<ArtConceptId, ImageSourcePropType>> = {
  a: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-a-ambient.jpg'),
  b: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-b-ambient.jpg'),
  c: require('../../../../assets/chakra-yantras/concepts/muladhara-concept-c-ambient.jpg'),
};

/** Fuente cliente (damero grabado, sin alpha) — no usar en render; ver `KEYING.md`. */
const SVADHISTHANA_EMBLEM_SOURCE = require('../../../../assets/chakra-yantras/concepts/svadhisthana-emblem-source.png');

/** Matte real para lab / FX (`npm run key:svadhisthana`). */
const SVADHISTHANA_KEYED = require('../../../../assets/chakra-yantras/final/svadhisthana-keyed.png');

export const MULADHARA_ART_CONCEPT_IDS: ArtConceptId[] = ['a', 'b', 'c'];

export const SVADHISTHANA_ART_COMPARE_IDS: ArtConceptId[] = ['emblem', 'retouched'];

export function getArtConceptImage(
  chakraId: ChakraYantraId,
  concept: ArtConceptId,
  kind: ArtAssetKind,
): ImageSourcePropType {
  if (chakraId === 'svadhisthana') {
    if (kind === 'isolated') {
      return SVADHISTHANA_KEYED;
    }
    return concept === 'emblem' ? SVADHISTHANA_EMBLEM_SOURCE : SVADHISTHANA_KEYED;
  }

  if (kind === 'isolated') {
    return MULADHARA_ISOLATED[concept];
  }
  const ambient = MULADHARA_AMBIENT[concept];
  if (!ambient) {
    return MULADHARA_ISOLATED[concept];
  }
  return ambient;
}