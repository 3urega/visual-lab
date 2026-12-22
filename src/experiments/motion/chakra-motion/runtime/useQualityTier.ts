import { useEffect, useState } from 'react';

import type { QualityTier } from '../types';
import type { FrameMetrics } from '@/hooks/frameMetricsUtils';

import { useUiFrameMetrics } from '@/hooks/useUiFrameMetrics';

const BUDGET_MS = 20;
const DEGRADE_WINDOW_MS = 2000;

type Options = {
  requested: QualityTier;
  metricsActive: boolean;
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

export function useQualityTier({ requested, metricsActive }: Options): QualityState {
  const uiMetrics = useUiFrameMetrics(requested === 'auto' && metricsActive);
  const [tier, setTier] = useState<Exclude<QualityTier, 'auto'>>(
    requested === 'auto' ? 'balanced' : requested,
  );
  const [degradeSince, setDegradeSince] = useState<number | null>(null);

  useEffect(() => {
    if (requested !== 'auto') {
      setTier(requested);
      setDegradeSince(null);
      return;
    }
    setTier('balanced');
    setDegradeSince(null);
  }, [requested]);

  useEffect(() => {
    if (requested !== 'auto' || !metricsActive) {
      return;
    }
    if (uiMetrics.p95Ms <= 0) {
      return;
    }
    const overBudget = uiMetrics.p95Ms > BUDGET_MS * 1.5;
    if (!overBudget) {
      setDegradeSince(null);
      return;
    }
    const now = Date.now();
    if (degradeSince === null) {
      setDegradeSince(now);
      return;
    }
    if (now - degradeSince >= DEGRADE_WINDOW_MS && tier !== 'low') {
      setTier((current) => (current === 'high' ? 'balanced' : 'low'));
      setDegradeSince(null);
    }
  }, [requested, metricsActive, uiMetrics.p95Ms, degradeSince, tier]);

  const settings = TIER_SETTINGS[tier];
  return { tier, ...settings };
}