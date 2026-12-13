/* eslint-disable @typescript-eslint/no-require-imports */

import type { ChakraYantraId } from './types';

export const MULADHARA_MASTER_KEYED = require('../../../../assets/chakra-yantras/final/muladhara-keyed.png');

export const SVADHISTHANA_MASTER_KEYED = require('../../../../assets/chakra-yantras/final/svadhisthana-keyed.png');

/** Ilustración maestra con alpha (derivada; ver `assets/chakra-yantras/final/KEYING.md`). */
export function getChakraMasterKeyed(chakraId: ChakraYantraId): number {
  return chakraId === 'svadhisthana' ? SVADHISTHANA_MASTER_KEYED : MULADHARA_MASTER_KEYED;
}