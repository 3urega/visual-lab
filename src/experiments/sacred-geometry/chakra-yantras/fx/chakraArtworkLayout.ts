import type { ChakraYantraId } from '../types';

export type ArtworkLayout = {
  cx: number;
  cy: number;
  size: number;
  x: number;
  y: number;
};

export type PetalHighlightDir = { dx: number; dy: number };

export type ChakraEnergyLayoutProfile = {
  /** Multiplica `parameters.artworkScale` (encuadre del keyed). */
  artworkScaleFactor: number;
  ringRadius: {
    outer: number;
    inner: number;
    core: number;
  };
  petalHighlightRadius: number;
  petalHighlights: readonly PetalHighlightDir[];
  /** Compensa paletas claras (p. ej. sacral) donde motas y plasma se confunden. */
  particleVisibilityScale: number;
};

const FOUR_CARDINALS: readonly PetalHighlightDir[] = [
  { dx: 0, dy: -1 },
  { dx: 1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
];

function sixPetalDirections(): readonly PetalHighlightDir[] {
  return Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return { dx: Math.cos(a), dy: Math.sin(a) };
  });
}

const MULADHARA_PROFILE: ChakraEnergyLayoutProfile = {
  artworkScaleFactor: 1,
  ringRadius: { outer: 0.46, inner: 0.17, core: 0.09 },
  petalHighlightRadius: 0.41,
  petalHighlights: FOUR_CARDINALS,
  particleVisibilityScale: 1,
};

const SVADHISTHANA_PROFILE: ChakraEnergyLayoutProfile = {
  artworkScaleFactor: 0.94,
  ringRadius: { outer: 0.47, inner: 0.18, core: 0.095 },
  petalHighlightRadius: 0.4,
  petalHighlights: sixPetalDirections(),
  particleVisibilityScale: 1.55,
};

const PROFILES: Record<ChakraYantraId, ChakraEnergyLayoutProfile> = {
  muladhara: MULADHARA_PROFILE,
  svadhisthana: SVADHISTHANA_PROFILE,
};

export function getChakraEnergyLayoutProfile(chakraId: ChakraYantraId): ChakraEnergyLayoutProfile {
  return PROFILES[chakraId];
}

/** Encuadre normalizado del símbolo en el canvas (simetría frontal). */
export function computeArtworkLayout(
  width: number,
  height: number,
  artworkScale: number,
): ArtworkLayout {
  const minDim = Math.min(width, height);
  const size = minDim * artworkScale;
  const cx = width / 2;
  const cy = height / 2;
  return {
    cx,
    cy,
    size,
    x: cx - size / 2,
    y: cy - size / 2,
  };
}

/** @deprecated Usar `getChakraEnergyLayoutProfile(chakraId).ringRadius` */
export const ENERGY_RING_RADIUS = MULADHARA_PROFILE.ringRadius;

/** @deprecated Usar perfil por chakra */
export const PETAL_HIGHLIGHT_RADIUS = MULADHARA_PROFILE.petalHighlightRadius;