import type { ChakraYantrasParams } from '../types';

import { fx01Defaults } from './fx01Base';

/**
 * Look **definitivo Muladhara** — coincide con `defaultParameters` al abrir o recargar
 * el experimento (`muladharaBaseParameters` importa esto).
 *
 * Asset: `final/muladhara-keyed.png` · Escena: `MuladharaEnergyScene` · `geometrySource: energy-fx`.
 */
export const muladharaDefinitiveParameters: ChakraYantrasParams = {
  chakraId: 'muladhara',
  geometrySource: 'energy-fx',
  artConcept: 'c2',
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
  primaryColor: '#c41e3a',
  goldColor: '#f0c878',
  ...fx01Defaults,
};