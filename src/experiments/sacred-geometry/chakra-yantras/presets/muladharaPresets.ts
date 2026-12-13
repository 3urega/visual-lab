import type { BuiltinPreset } from '@/core/presets';

import type { ChakraYantrasParams } from '../types';

import { muladharaDefinitiveParameters } from './muladharaDefinitive';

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
      auraIntensity: 0.52,
      coreIntensity: 0.62,
      bloomIntensity: 14,
      energyPulseSpeed: 0.12,
      overallAnimationSpeed: 0.22,
      plasmaIntensity: 0.34,
      plasmaSpeed: 0.28,
      particleDensity: 0.26,
      particleSpeed: 0.22,
    },
  },
  {
    id: 'fx01-awakening',
    name: 'FX-01 — Awakening',
    description: 'Energía creciente, anillos más vivos.',
    parameters: {
      ...fxBase,
      auraIntensity: 0.72,
      coreIntensity: 0.84,
      bloomIntensity: 18,
      energyPulseSpeed: 0.22,
      overallAnimationSpeed: 0.38,
      plasmaIntensity: 0.58,
      plasmaSpeed: 0.46,
      particleDensity: 0.44,
      particleSpeed: 0.38,
    },
  },
  {
    id: 'fx01-radiant',
    name: 'FX-01 — Radiant',
    description: 'Máxima intensidad cinematográfica (FX-01).',
    parameters: {
      ...fxBase,
      auraIntensity: 0.88,
      coreIntensity: 0.95,
      bloomIntensity: 22,
      energyPulseSpeed: 0.28,
      overallAnimationSpeed: 0.45,
      plasmaIntensity: 0.78,
      plasmaSpeed: 0.36,
      particleDensity: 0.62,
      particleSpeed: 0.46,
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