import type { ParameterDefinition } from '@/core/ParameterDefinition';

import type { HybridVisualEffectsParams, RenderMode } from './types';

type ParamKey = keyof HybridVisualEffectsParams & string;
type ParamDef = ParameterDefinition<ParamKey>;

const SHARED: ParamDef[] = [
  {
    key: 'renderMode',
    label: 'Render mode',
    type: 'enum',
    options: [
      { value: 'procedural', label: 'Procedural' },
      { value: 'textured', label: 'Textured' },
      { value: 'hybrid', label: 'Hybrid' },
    ],
  },
  { key: 'speed', label: 'Animation Speed', type: 'number', min: 0.15, max: 1.5, step: 0.05 },
  {
    key: 'energyIntensity',
    label: 'Energy Intensity',
    type: 'number',
    min: 0.4,
    max: 1.8,
    step: 0.05,
  },
  {
    key: 'colorIntensity',
    label: 'Color Intensity',
    type: 'number',
    min: 0.3,
    max: 1.5,
    step: 0.05,
  },
  { key: 'glow', label: 'Glow', type: 'number', min: 0, max: 1.5, step: 0.05 },
  { key: 'distortion', label: 'Distortion', type: 'number', min: 0, max: 1, step: 0.05 },
  {
    key: 'particleDensity',
    label: 'Particle Density',
    type: 'number',
    min: 0,
    max: 1,
    step: 0.05,
  },
  { key: 'paused', label: 'Pausar animación', type: 'boolean' },
];

const PROCEDURAL: ParamDef[] = [
  { key: 'noiseScale', label: 'Noise Scale', type: 'number', min: 0.5, max: 2.5, step: 0.05 },
  { key: 'turbulence', label: 'Turbulence', type: 'number', min: 0, max: 1, step: 0.05 },
  { key: 'fbmOctaves', label: 'FBM Octaves', type: 'number', min: 3, max: 5, step: 1 },
];

const TEXTURED: ParamDef[] = [
  { key: 'textureScale', label: 'Texture Scale', type: 'number', min: 0.8, max: 3, step: 0.05 },
  {
    key: 'textureContrast',
    label: 'Texture Contrast',
    type: 'number',
    min: 0,
    max: 1,
    step: 0.05,
  },
  { key: 'textureBlend', label: 'Texture Blend', type: 'number', min: 0, max: 1, step: 0.05 },
  {
    key: 'textureMotion',
    label: 'Texture Motion',
    type: 'number',
    min: 0,
    max: 1,
    step: 0.05,
  },
];

const HYBRID: ParamDef[] = [
  {
    key: 'textureInfluence',
    label: 'Texture Influence',
    type: 'number',
    min: 0,
    max: 1,
    step: 0.05,
  },
  {
    key: 'proceduralInfluence',
    label: 'Procedural Influence',
    type: 'number',
    min: 0,
    max: 1,
    step: 0.05,
  },
  { key: 'layerBlend', label: 'Layer Blend', type: 'number', min: 0, max: 1, step: 0.05 },
  {
    key: 'surfaceDetail',
    label: 'Surface Detail',
    type: 'number',
    min: 0,
    max: 1,
    step: 0.05,
  },
];

export const ALL_PARAMETER_DEFINITIONS: ParamDef[] = [
  ...SHARED,
  ...PROCEDURAL,
  ...TEXTURED,
  ...HYBRID,
];

export function resolveParameterDefinitions(
  params: HybridVisualEffectsParams,
): ParamDef[] {
  const mode: RenderMode = params.renderMode;
  const extra =
    mode === 'procedural' ? PROCEDURAL : mode === 'textured' ? TEXTURED : HYBRID;
  return [...SHARED, ...extra];
}