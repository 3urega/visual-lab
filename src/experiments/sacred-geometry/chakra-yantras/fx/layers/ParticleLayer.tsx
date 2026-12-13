/** FX-03 — partículas (stub en FX-01). */
type Props = {
  particleDensity: number;
};

export function ParticleLayer({ particleDensity }: Props) {
  if (particleDensity <= 0.01) {
    return null;
  }
  return null;
}