/** FX-02 — plasma filamentos (stub en FX-01). */
type Props = {
  plasmaIntensity: number;
};

export function PlasmaLayer({ plasmaIntensity }: Props) {
  if (plasmaIntensity <= 0.01) {
    return null;
  }
  return null;
}