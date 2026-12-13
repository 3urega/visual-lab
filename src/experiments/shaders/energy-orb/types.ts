export type EnergyOrbParams = {
  speed: number;
  wobbleSpeed: number;
  distortionIntensity: number;
  noiseScale: number;
  innerRadius: number;
  glowIntensity: number;
  breathingIntensity: number;
  paused: boolean;
  paletteColor1: string;
  paletteColor2: string;
  paletteColor3: string;
  /** 0 = anillo hueco; 1 = mezcla de relleno procedural. */
  interiorFill: number;
  /** 0 ninguno, 1 Nebula, 2 Solar. */
  interiorMode: number;
  nebulaScale: number;
  nebulaTurbulence: number;
  interiorMotion: number;
  solarGranulation: number;
  solarFlareIntensity: number;
  solarCoronaBoost: number;
};