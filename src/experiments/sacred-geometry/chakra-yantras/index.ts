import type { VisualExperiment } from '@/core/Experiment';

import { ChakraYantrasComponent } from './Component';
import { chakraYantrasMeta } from './meta';
import {
  muladharaBaseParameters,
  muladharaBuiltinPresets,
} from './presets/muladharaPresets';
import type { ChakraYantrasParams } from './types';

export const chakraYantras: VisualExperiment<ChakraYantrasParams> = {
  ...chakraYantrasMeta,
  defaultParameters: muladharaBaseParameters,
  parameterDefinitions: [
    {
      key: 'geometrySource',
      label: 'Fuente visual',
      type: 'enum',
      options: [
        { value: 'art-compare', label: 'ILD — comparar conceptos' },
        { value: 'art-concept', label: 'ILD — un concepto' },
        { value: 'procedural', label: 'G1 — procedural Skia (archivo)' },
      ],
    },
    {
      key: 'artConcept',
      label: 'Concepto artístico',
      type: 'enum',
      options: [
        { value: 'a', label: 'A — orgánico' },
        { value: 'b', label: 'B — ornamental' },
        { value: 'c', label: 'C — ceremonial' },
        { value: 'c2', label: 'C2 — ILD2 refinamiento' },
      ],
    },
    {
      key: 'artAssetKind',
      label: 'Tipo de asset',
      type: 'enum',
      options: [
        { value: 'isolated', label: 'Símbolo aislado' },
        { value: 'ambient', label: 'Referencia acabado' },
      ],
    },
    {
      key: 'svgPreviewScale',
      label: 'Escala preview',
      type: 'number',
      min: 0.55,
      max: 1.25,
      step: 0.05,
    },
    {
      key: 'showReferenceOverlay',
      label: 'Overlay lineup siete (composición)',
      type: 'boolean',
    },
    {
      key: 'referenceOpacity',
      label: 'Opacidad overlay lineup',
      type: 'number',
      min: 0.1,
      max: 0.85,
      step: 0.05,
    },
    {
      key: 'geometryScale',
      label: 'Escala geometría',
      type: 'number',
      min: 0.55,
      max: 1.15,
      step: 0.05,
    },
    {
      key: 'petalLength',
      label: 'Largo pétalos',
      type: 'number',
      min: 0.22,
      max: 0.55,
      step: 0.01,
    },
    {
      key: 'squareSize',
      label: 'Tamaño cuadrado',
      type: 'number',
      min: 0.12,
      max: 0.35,
      step: 0.01,
    },
    {
      key: 'ringThickness',
      label: 'Grosor anillo',
      type: 'number',
      min: 0.02,
      max: 0.08,
      step: 0.005,
    },
    {
      key: 'geometryOnly',
      label: 'Vista solo geometría',
      type: 'boolean',
    },
    {
      key: 'glowIntensity',
      label: 'Intensidad glow',
      type: 'number',
      min: 0,
      max: 28,
      step: 1,
    },
    {
      key: 'breathSpeed',
      label: 'Velocidad respiración',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.05,
    },
    { key: 'primaryColor', label: 'Color primario', type: 'color' },
    { key: 'goldColor', label: 'Color dorado', type: 'color' },
    { key: 'paused', label: 'Pausar animación', type: 'boolean' },
  ],
  builtinPresets: muladharaBuiltinPresets,
  Component: ChakraYantrasComponent,
};