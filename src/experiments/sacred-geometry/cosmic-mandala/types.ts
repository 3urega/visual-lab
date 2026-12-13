import type { ColorPaletteId } from './palettes';

export type CosmicMandalaParams = {
  symmetry: number;
  ringCount: number;
  rotationSpeed: number;
  geometryScale: number;
  coreIntensity: number;
  pulseSpeed: number;
  glowIntensity: number;
  particleCount: number;
  particleSpeed: number;
  colorPalette: ColorPaletteId;
};