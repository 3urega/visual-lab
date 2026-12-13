import type { BuiltinPreset } from '@/core/presets';

import type { ChakraYantrasParams } from '../types';

import { muladharaDefinitiveParameters } from './muladharaDefinitive';
import {
  fx01AwakeningVariant,
  fx01CalmVariant,
  fx01RadiantVariant,
} from './fx01PresetVariants';

/** Default al recargar = look definitivo (ver `DEFINITIVE-FX.md`). */
export const muladharaBaseParameters: ChakraYantrasParams = {
  ...muladharaDefinitiveParameters,
};

const fxBase = {
  ...muladharaBaseParameters,
  geometrySource: 'energy-fx' as const,
  geometryOnly: false,
  showReferenceOverlay: false,
};

export const muladharaBuiltinPresets: BuiltinPreset<ChakraYantrasParams>[] = [
  {
    id: 'muladhara-definitive',
    name: 'Muladhara — definitivo',
    description: 'Look de producto (mismo que al abrir / recargar el experimento).',
    parameters: { ...muladharaDefinitiveParameters },
  },
  {
    id: 'fx01-calm',
    name: 'FX-01 — Calm',
    description: 'Iluminación suave, pulso contemplativo.',
    parameters: {
      ...fxBase,
      ...fx01CalmVariant,
    },
  },
  {
    id: 'fx01-awakening',
    name: 'FX-01 — Awakening',
    description: 'Energía creciente, anillos más vivos.',
    parameters: {
      ...fxBase,
      ...fx01AwakeningVariant,
    },
  },
  {
    id: 'fx01-radiant',
    name: 'FX-01 — Radiant',
    description: 'Máxima intensidad cinematográfica (FX-01).',
    parameters: {
      ...fxBase,
      ...fx01RadiantVariant,
    },
  },
  {
    id: 'ild-compare-isolated',
    name: 'ILD — comparar A/B/C (aislado)',
    description: 'Image-led Design — conceptos artísticos, símbolo aislado.',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'art-compare',
      artAssetKind: 'isolated',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'ild-compare-ambient',
    name: 'ILD — comparar A/B/C (acabado)',
    description: 'Referencia de acabado ambiental (no es geometría fuente).',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'art-compare',
      artAssetKind: 'ambient',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'ild-concept-a',
    name: 'ILD — concepto A',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'art-concept',
      artConcept: 'a',
      artAssetKind: 'isolated',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'ild-concept-b',
    name: 'ILD — concepto B',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'art-concept',
      artConcept: 'b',
      artAssetKind: 'isolated',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'ild-concept-c',
    name: 'ILD — concepto C',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'art-concept',
      artConcept: 'c',
      artAssetKind: 'isolated',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'ild-concept-c2',
    name: 'ILD2 — C2 refinamiento',
    description: 'CHAKRA-01-ILD2 — dirección C + ornamentación B.',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'art-concept',
      artConcept: 'c2',
      artAssetKind: 'isolated',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'muladhara-sculpt',
    name: 'G1 — procedural sculpt',
    description: 'CHAKRA-01-G1 — geometría Skia procedural (baseline).',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'procedural',
      geometryOnly: true,
      showReferenceOverlay: false,
    },
  },
  {
    id: 'muladhara-soft-glow',
    name: 'Muladhara soft glow',
    description: 'Halos más amplios, respiración lenta.',
    parameters: {
      ...muladharaBaseParameters,
      geometryOnly: false,
      glowIntensity: 18,
      breathSpeed: 0.22,
      referenceOpacity: 0.35,
      showReferenceOverlay: false,
      paused: false,
    },
  },
  {
    id: 'compare-lineup',
    name: 'Compare seven lineup',
    description: 'Overlay de la línea de siete para paleta global.',
    parameters: {
      ...muladharaBaseParameters,
      geometrySource: 'procedural',
      geometryOnly: false,
      showReferenceOverlay: true,
      referenceMode: 'seven-lineup',
      referenceOpacity: 0.5,
    },
  },
];