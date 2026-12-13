import type { BuiltinPreset } from '@/core/presets';

import type { ChakraYantrasParams } from '../types';

import {
  fx01AwakeningVariant,
  fx01CalmVariant,
  fx01RadiantVariant,
} from './fx01PresetVariants';
import { svadhisthanaDefinitiveParameters } from './svadhisthanaDefinitive';

const ildBase: ChakraYantrasParams = {
  ...svadhisthanaDefinitiveParameters,
  geometrySource: 'art-concept',
  geometryOnly: true,
  showReferenceOverlay: false,
  artAssetKind: 'isolated',
};

const fxBase: ChakraYantrasParams = {
  ...svadhisthanaDefinitiveParameters,
  geometrySource: 'energy-fx',
  geometryOnly: false,
  showReferenceOverlay: false,
};

export const svadhisthanaBuiltinPresets: BuiltinPreset<ChakraYantrasParams>[] = [
  {
    id: 'svadhisthana-emblem',
    name: 'CHAKRA-02 — emblema (referencia)',
    description: 'Modelo cliente — emblema dorado (intocable).',
    parameters: {
      ...ildBase,
      artConcept: 'emblem',
    },
  },
  {
    id: 'svadhisthana-master',
    name: 'CHAKRA-02 — maestro ILD2',
    description: 'Retoque inicial + keyed; puerta de aceptación.',
    parameters: {
      ...ildBase,
      artConcept: 'retouched',
    },
  },
  {
    id: 'svadhisthana-compare',
    name: 'CHAKRA-02 — comparar emblema / maestro',
    parameters: {
      ...ildBase,
      geometrySource: 'art-compare',
    },
  },
  {
    id: 'svadhisthana-definitive',
    name: 'CHAKRA-02 — definitivo',
    description: 'Look aprobado — mismo stack FX que Muladhara + paleta sacral.',
    parameters: { ...svadhisthanaDefinitiveParameters },
  },
  {
    id: 'svadhisthana-fx-calm',
    name: 'CHAKRA-02 — FX Calm',
    description: 'Variante suave (iluminación + plasma + partículas).',
    parameters: { ...fxBase, ...fx01CalmVariant },
  },
  {
    id: 'svadhisthana-fx-awakening',
    name: 'CHAKRA-02 — FX Awakening',
    description: 'Energía creciente — misma curva que Muladhara FX.',
    parameters: { ...fxBase, ...fx01AwakeningVariant },
  },
  {
    id: 'svadhisthana-fx-radiant',
    name: 'CHAKRA-02 — FX Radiant',
    description: 'Máxima intensidad cinematográfica.',
    parameters: { ...fxBase, ...fx01RadiantVariant },
  },
];