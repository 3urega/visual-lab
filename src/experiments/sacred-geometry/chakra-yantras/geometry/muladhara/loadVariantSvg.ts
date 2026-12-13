import type { SvgProps } from 'react-native-svg';
import type { FC } from 'react';

import VariantA from './variants/variant-a.svg';
import VariantB from './variants/variant-b.svg';
import VariantC from './variants/variant-c.svg';
import VariantC1 from './variants/variant-c1.svg';
import VariantC2 from './variants/variant-c2.svg';
import VariantC3 from './variants/variant-c3.svg';

import type { SvgCompareSet, SvgVariantId } from '../../types';

export type MuladharaSvgVariantId = SvgVariantId;

export const MULADHARA_COMPARE_SETS: Record<SvgCompareSet, MuladharaSvgVariantId[]> = {
  abc: ['a', 'b', 'c'],
  'c-refine': ['c1', 'c2', 'c3'],
};

export const MULADHARA_SVG_LABELS: Record<MuladharaSvgVariantId, string> = {
  a: 'Variant A — orgánico',
  b: 'Variant B — ornamental',
  c: 'Variant C — referencia',
  c1: 'C1 — anchos y suaves',
  c2: 'C2 — largos y puntiagudos',
  c3: 'C3 — integración disco',
};

export type MuladharaSvgComponent = FC<SvgProps>;

const COMPONENTS: Record<MuladharaSvgVariantId, MuladharaSvgComponent> = {
  a: VariantA,
  b: VariantB,
  c: VariantC,
  c1: VariantC1,
  c2: VariantC2,
  c3: VariantC3,
};

export function getMuladharaSvgComponent(variant: MuladharaSvgVariantId): MuladharaSvgComponent {
  return COMPONENTS[variant];
}

export function getMuladharaCompareVariants(set: SvgCompareSet): MuladharaSvgVariantId[] {
  return MULADHARA_COMPARE_SETS[set];
}