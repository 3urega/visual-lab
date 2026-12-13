import { Circle, Group } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import type { CosmicPalette } from '../palettes';
import type { CosmicMandalaParams } from '../types';

const MAX_PARTICLES = 48;

type ParticleSlot = {
  orbitRadius: number;
  phaseOffset: number;
  size: number;
  alpha: number;
  direction: number;
};

function ParticleDot({
  cx,
  cy,
  slot,
  particlePhase,
  color,
}: {
  cx: number;
  cy: number;
  slot: ParticleSlot;
  particlePhase: SharedValue<number>;
  color: string;
}) {
  const position = useDerivedValue(() => {
    const angle = slot.phaseOffset + particlePhase.value * Math.PI * 2 * slot.direction;
    const flicker = 0.85 + 0.15 * Math.sin(angle * 2 + particlePhase.value * Math.PI * 2);
    return {
      x: cx + Math.cos(angle) * slot.orbitRadius,
      y: cy + Math.sin(angle) * slot.orbitRadius,
      opacity: slot.alpha * flicker,
    };
  });

  const px = useDerivedValue(() => position.value.x);
  const py = useDerivedValue(() => position.value.y);
  const opacity = useDerivedValue(() => position.value.opacity);

  return <Circle cx={px} cy={py} r={slot.size} color={color} opacity={opacity} />;
}

export function OrbitalParticles({
  cx,
  cy,
  baseRadius,
  palette,
  parameters,
  particlePhase,
}: {
  cx: number;
  cy: number;
  baseRadius: number;
  palette: CosmicPalette;
  parameters: CosmicMandalaParams;
  particlePhase: SharedValue<number>;
}) {
  const pool = useMemo(() => {
    const slots: ParticleSlot[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let index = 0; index < MAX_PARTICLES; index += 1) {
      const t = index / MAX_PARTICLES;
      slots.push({
        orbitRadius: baseRadius * (0.38 + t * 0.75),
        phaseOffset: index * golden,
        size: 0.75 + (index % 5) * 0.2,
        alpha: 0.12 + (index % 4) * 0.06,
        direction: index % 3 === 0 ? -1 : 1,
      });
    }
    return slots;
  }, [baseRadius]);

  const count = Math.min(MAX_PARTICLES, Math.max(0, Math.floor(parameters.particleCount)));
  const active = pool.slice(0, count);

  return (
    <Group>
      {active.map((slot, index) => (
        <ParticleDot
          key={`particle-${index}`}
          cx={cx}
          cy={cy}
          slot={slot}
          particlePhase={particlePhase}
          color={palette.particle}
        />
      ))}
    </Group>
  );
}