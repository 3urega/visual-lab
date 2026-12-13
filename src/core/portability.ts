/**
 * Clasificación Android First — ver docs/PORTABILITY-POLICY.md
 */
export type PortabilityStatus = 'portable' | 'adaptable' | 'lab-only';

export const PORTABILITY_LABELS: Record<PortabilityStatus, string> = {
  portable: 'Portable',
  adaptable: 'Adaptable',
  'lab-only': 'Solo laboratorio',
};