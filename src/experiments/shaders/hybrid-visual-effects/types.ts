export type RenderMode = 'procedural' | 'textured' | 'hybrid';

export type HybridVisualEffectsParams = {
  renderMode: RenderMode;
  speed: number;
  energyIntensity: number;
  colorIntensity: number;
  glow: number;
  distortion: number;
  particleDensity: number;
  paused: boolean;
  noiseScale: number;
  turbulence: number;
  fbmOctaves: number;
  textureScale: number;
  textureContrast: number;
  textureBlend: number;
  textureMotion: number;
  textureInfluence: number;
  proceduralInfluence: number;
  layerBlend: number;
  surfaceDetail: number;
  paletteColor1: string;
  paletteColor2: string;
  paletteColor3: string;
  paletteColor4: string;
};