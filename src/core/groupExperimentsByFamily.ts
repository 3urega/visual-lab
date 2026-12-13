import type { ExperimentFamily } from './Experiment';
import type { ExperimentMeta } from './experimentCatalog';

export const FAMILY_ORDER: ExperimentFamily[] = [
  'foundation',
  'shaders',
  'light',
  'geometry',
  'particles',
  'motion',
  'interaction',
];

export const FAMILY_LABELS: Record<ExperimentFamily, string> = {
  foundation: 'Cimientos',
  shaders: 'Shaders',
  light: 'Luz',
  geometry: 'Geometría sagrada',
  particles: 'Partículas',
  motion: 'Movimiento',
  interaction: 'Interacción',
};

export type ExperimentFamilyGroup = {
  family: ExperimentFamily;
  label: string;
  experiments: ExperimentMeta[];
};

export function groupExperimentsByFamily(catalog: ExperimentMeta[]): ExperimentFamilyGroup[] {
  const byFamily = new Map<ExperimentFamily, ExperimentMeta[]>();
  for (const item of catalog) {
    const list = byFamily.get(item.family) ?? [];
    list.push(item);
    byFamily.set(item.family, list);
  }

  const groups: ExperimentFamilyGroup[] = [];
  for (const family of FAMILY_ORDER) {
    const experiments = byFamily.get(family);
    if (experiments && experiments.length > 0) {
      groups.push({
        family,
        label: FAMILY_LABELS[family],
        experiments,
      });
    }
  }

  for (const [family, experiments] of byFamily) {
    if (!FAMILY_ORDER.includes(family)) {
      groups.push({
        family,
        label: FAMILY_LABELS[family] ?? family,
        experiments,
      });
    }
  }

  return groups;
}