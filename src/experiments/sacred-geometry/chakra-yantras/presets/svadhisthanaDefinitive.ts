import type { ChakraYantrasParams } from '../types';

import { fx01Defaults } from './fx01Base';

/**
 * CHAKRA-02 — look aprobado (emblema + keyed interino).
 * Misma escena FX que Muladhara (`ChakraEnergyScene`).
 */
export const svadhisthanaDefinitiveParameters: ChakraYantrasParams = {
  chakraId: 'svadhisthana',
  geometrySource: 'energy-fx',
  artConcept: 'retouched',
  artAssetKind: 'isolated',
  svgCompareSet: 'c-refine',
  svgVariant: 'c1',
  svgPreviewScale: 1,
  showReferenceOverlay: false,
  referenceMode: 'seven-lineup',
  referenceOpacity: 0.48,
  geometryScale: 0.96,
  petalLength: 0.26,
  squareSize: 0.18,
  ringThickness: 0.042,
  primaryColor: '#E65100',
  goldColor: '#f5d08a',
  ...fx01Defaults,
};