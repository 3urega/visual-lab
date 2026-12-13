export type ColorPaletteId =
  | 'cosmicGold'
  | 'etherealViolet'
  | 'celestialBlue'
  | 'sacredEnergy';

export type CosmicPalette = {
  backgroundTop: string;
  backgroundBottom: string;
  primary: string;
  secondary: string;
  accent: string;
  coreInner: string;
  coreOuter: string;
  ring: string;
  particle: string;
  glow: string;
};

export const palettes: Record<ColorPaletteId, CosmicPalette> = {
  cosmicGold: {
    backgroundTop: '#0a0812',
    backgroundBottom: '#010104',
    primary: '#d4af37',
    secondary: '#8a6b2d',
    accent: '#ffe9a8',
    coreInner: '#fff4cc',
    coreOuter: '#c9942e',
    ring: '#e8c56b',
    particle: '#ffd87a',
    glow: '#d4af37',
  },
  etherealViolet: {
    backgroundTop: '#0d0a1a',
    backgroundBottom: '#04020c',
    primary: '#9b7cff',
    secondary: '#5c4a9e',
    accent: '#e8d9ff',
    coreInner: '#f0e6ff',
    coreOuter: '#7a5cf5',
    ring: '#b89cff',
    particle: '#d4c4ff',
    glow: '#8b6fff',
  },
  celestialBlue: {
    backgroundTop: '#060d18',
    backgroundBottom: '#02060f',
    primary: '#3db8ff',
    secondary: '#1a6aa8',
    accent: '#b8f0ff',
    coreInner: '#e0f7ff',
    coreOuter: '#2196f3',
    ring: '#5cc8ff',
    particle: '#7ee0ff',
    glow: '#2e9ad9',
  },
  sacredEnergy: {
    backgroundTop: '#120818',
    backgroundBottom: '#05020a',
    primary: '#e040a0',
    secondary: '#9b59d4',
    accent: '#ffb8e8',
    coreInner: '#ffe8f5',
    coreOuter: '#d84a9a',
    ring: '#e878c8',
    particle: '#ff6ec7',
    glow: '#b84ad4',
  },
};

export function resolvePalette(id: ColorPaletteId): CosmicPalette {
  return palettes[id];
}