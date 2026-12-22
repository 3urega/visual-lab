import { useMemo } from 'react';

import type { QualityTier } from '../types';

type Options = {
  requested: QualityTier;
};

type QualityState = {
  tier: Exclude<QualityTier, 'auto'>;
  particleCount: number;
  fogOctaves: number;
};

const TIER_SETTINGS: Record<Exclude<QualityTier, 'auto'>, Omit<QualityState, 'tier'>> = {
  high: { particleCount: 64, fogOctaves: 3 },
  balanced: { particleCount: 40, fogOctaves: 2 },
  low: { particleCount: 24, fogOctaves: 1 },
};

/** `auto` fija `balanced` en CMS-B1; degradación dinámica en iteraciones posteriores. */
export function useQualityTier({ requested }: Options): QualityState {
  return useMemo(() => {
    const tier: Exclude<QualityTier, 'auto'> =
      requested === 'auto' || requested === 'balanced'
        ? 'balanced'
        : requested === 'high'
          ? 'high'
          : 'low';
    return { tier, ...TIER_SETTINGS[tier] };
  }, [requested]);
}