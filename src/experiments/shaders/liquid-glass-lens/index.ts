import type { VisualExperiment } from '@/core/Experiment';
import type { BuiltinPreset } from '@/core/presets';

import { LiquidGlassLensComponent } from './Component';
import { liquidGlassLensMeta } from './meta';
import type { LiquidGlassLensParams } from './types';

const defaultParameters: LiquidGlassLensParams = {
  lensRadius: 100,
  refractionIntensity: 0.65,
  magnification: 0.85,
  blurIntensity: 2,
  chromaticAberration: 3,
  edgeGlow: 0.85,
  specularIntensity: 0.7,
};

const builtinPresets: BuiltinPreset<LiquidGlassLensParams>[] = [
  {
    id: 'crystal-clear',
    name: 'Crystal Clear',
    description: 'Cristal transparente, refracción suave.',
    parameters: {
      ...defaultParameters,
      lensRadius: 90,
      refractionIntensity: 0.35,
      magnification: 0.92,
      blurIntensity: 0.75,
      chromaticAberration: 1,
      edgeGlow: 0.45,
      specularIntensity: 0.55,
    },
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    description: 'Efecto equilibrado de cristal líquido.',
    parameters: { ...defaultParameters },
  },
  {
    id: 'magnifying-lens',
    name: 'Magnifying Lens',
    description: 'Ampliación más pronunciada.',
    parameters: {
      ...defaultParameters,
      lensRadius: 120,
      refractionIntensity: 0.55,
      magnification: 0.62,
      blurIntensity: 1.5,
      chromaticAberration: 2,
      edgeGlow: 0.6,
      specularIntensity: 0.65,
    },
  },
  {
    id: 'ethereal',
    name: 'Ethereal',
    description: 'Brillo de borde y aberración cromática visibles.',
    parameters: {
      ...defaultParameters,
      lensRadius: 105,
      refractionIntensity: 0.75,
      magnification: 0.8,
      blurIntensity: 2.5,
      chromaticAberration: 9,
      edgeGlow: 1.25,
      specularIntensity: 1.2,
    },
  },
];

export const liquidGlassLens: VisualExperiment<LiquidGlassLensParams> = {
  ...liquidGlassLensMeta,
  defaultParameters,
  parameterDefinitions: [
    {
      key: 'lensRadius',
      label: 'Lens Radius',
      type: 'number',
      min: 40,
      max: 160,
      step: 2,
    },
    {
      key: 'refractionIntensity',
      label: 'Refraction Intensity',
      type: 'number',
      min: 0.2,
      max: 1.2,
      step: 0.05,
    },
    {
      key: 'magnification',
      label: 'Magnification',
      type: 'number',
      min: 0.5,
      max: 1.2,
      step: 0.02,
    },
    {
      key: 'blurIntensity',
      label: 'Blur Intensity',
      type: 'number',
      min: 0,
      max: 4,
      step: 0.25,
    },
    {
      key: 'chromaticAberration',
      label: 'Chromatic Aberration',
      type: 'number',
      min: 0,
      max: 12,
      step: 0.5,
    },
    {
      key: 'edgeGlow',
      label: 'Edge Glow',
      type: 'number',
      min: 0,
      max: 1.5,
      step: 0.05,
    },
    {
      key: 'specularIntensity',
      label: 'Specular Highlight',
      type: 'number',
      min: 0,
      max: 1.5,
      step: 0.05,
    },
  ],
  builtinPresets,
  Component: LiquidGlassLensComponent,
};