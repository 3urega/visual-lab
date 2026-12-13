import { Skia } from '@shopify/react-native-skia';

export type PetalParams = {
  innerRadius: number;
  outerRadius: number;
  maxWidth: number;
  curvature?: number;
};

export type PetalProfile = 'delicate' | 'ornamental' | 'elongated';

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

type ProfileTuning = {
  bellyPos: number;
  bellyWidth: number;
  tipRoundness: number;
  baseCup: number;
  tipReach: number;
};

const PROFILE_TUNING: Record<PetalProfile, ProfileTuning> = {
  delicate: {
    bellyPos: 0.52,
    bellyWidth: 0.88,
    tipRoundness: 0.22,
    baseCup: 0.38,
    tipReach: 0.94,
  },
  ornamental: {
    bellyPos: 0.58,
    bellyWidth: 1.05,
    tipRoundness: 0.14,
    baseCup: 0.48,
    tipReach: 0.97,
  },
  elongated: {
    bellyPos: 0.62,
    bellyWidth: 0.72,
    tipRoundness: 0.1,
    baseCup: 0.28,
    tipReach: 0.99,
  },
};

/** Silueta de loto en +X: sin vértices polares; punta redondeada. */
export function createLotusPetalPath(params: PetalParams, profile: PetalProfile) {
  const { innerRadius, outerRadius, maxWidth } = params;
  const tune = PROFILE_TUNING[profile];
  const length = Math.max(0.001, outerRadius - innerRadius);
  const halfW = Math.min(maxWidth, length * 0.42 * tune.bellyWidth);
  const bellyX = innerRadius + length * tune.bellyPos;
  const tipX = innerRadius + length * tune.tipReach;
  const tipRound = length * tune.tipRoundness;
  const baseCupY = halfW * tune.baseCup * 0.55;

  const svg = [
    `M ${innerRadius} 0`,
    `Q ${innerRadius + length * 0.08} ${baseCupY} ${bellyX} ${halfW}`,
    `C ${bellyX + length * 0.16} ${halfW * 0.88} ${tipX - tipRound * 2} ${halfW * 0.22} ${tipX} 0`,
    `C ${tipX - tipRound * 2} ${-halfW * 0.22} ${bellyX + length * 0.16} ${-halfW * 0.88} ${bellyX} ${-halfW}`,
    `Q ${innerRadius + length * 0.08} ${-baseCupY} ${innerRadius} 0`,
    'Z',
  ].join(' ');

  return Skia.Path.MakeFromSVGString(svg) ?? Skia.Path.Make();
}

/** @deprecated Use createLotusPetalPath */
export function createPetalPath(params: PetalParams) {
  const k = clamp01(params.curvature ?? 0.75);
  return createLotusPetalPath(
    { ...params, maxWidth: params.maxWidth * (0.85 + k * 0.1) },
    'ornamental',
  );
}