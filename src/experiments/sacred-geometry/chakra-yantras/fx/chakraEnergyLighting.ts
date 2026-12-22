/**
 * Iluminación compartida **energy-fx** (todos los chakras).
 * Ajusta el núcleo (bindu) y la aura respirante aquí — un solo lugar.
 */

export const CHAKRA_ENERGY_LIGHTING = {
  core: {
    /** Techo de opacidad del bindu con breath=1 (antes ~1.35; ahora mitad). */
    centerPeakScale: 0.5,
    volumetricBase: 0.72,
    volumetricBreath: 0.28,
    volumetricCoreGain: 0.35,
    hotspotWeightedSum: 0.55 + 0.35 + 0.45,
    surfaceGleamMax: 0.14,
  },
  aura: {
    outerBase: 0.3,
    outerBreathGain: 0.26,
    midBase: 0.2,
    midBreathGain: 0.2,
    goldBase: 0.14,
    goldBreathGain: 0.16,
    coreRadianceOuterBase: 0.26,
    coreRadianceOuterBreathGain: 0.22,
  },
} as const;

const C = CHAKRA_ENERGY_LIGHTING.core;
const A = CHAKRA_ENERGY_LIGHTING.aura;

/** Opacidad volumétrica bajo el PNG (CoreRadianceLayer). */
export function coreVolumetricOpacity(
  breath: number,
  coreIntensity: number,
  centerBrightnessScale: number,
): number {
  'worklet';
  const scale = C.centerPeakScale * centerBrightnessScale;
  return (
    breath * scale * (C.volumetricBase + C.volumetricBreath + coreIntensity * C.volumetricCoreGain)
  );
}

/** Hotspot sobre el bindu (HighlightLayer). */
export function coreHotspotOpacity(
  breath: number,
  coreIntensity: number,
  centerBrightnessScale: number,
): number {
  'worklet';
  const scale = C.centerPeakScale * centerBrightnessScale;
  return breath * scale * C.hotspotWeightedSum * coreIntensity;
}

/** Gleam en superficie del arte (EmissiveArtworkLayer). */
export function coreSurfaceGleamOpacity(
  breath: number,
  centerBrightnessScale: number,
): number {
  'worklet';
  return breath * C.surfaceGleamMax * centerBrightnessScale;
}

export function auraOuterOpacity(breath: number, auraIntensity: number): number {
  'worklet';
  return A.outerBase * auraIntensity + breath * A.outerBreathGain * auraIntensity;
}

export function auraMidOpacity(breath: number, auraIntensity: number): number {
  'worklet';
  return A.midBase * auraIntensity + breath * A.midBreathGain * auraIntensity;
}

export function auraGoldOpacity(breath: number, auraIntensity: number): number {
  'worklet';
  return A.goldBase * auraIntensity + breath * A.goldBreathGain * auraIntensity;
}

export function coreRadianceOuterPulse(breath: number, auraIntensity: number): number {
  'worklet';
  return A.coreRadianceOuterBase * auraIntensity + breath * A.coreRadianceOuterBreathGain * auraIntensity;
}