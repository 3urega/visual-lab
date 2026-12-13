import { Circle, Group, Path, RadialGradient, vec } from '@shopify/react-native-skia';
import { useMemo } from 'react';

import type { CosmicPalette } from '../palettes';
import { createLotusPetalPath } from '../utils/createPetalPath';
import { createPetalOrnamentPaths } from '../utils/createPetalOrnament';
import { buildArcPath } from '../utils/buildArcPath';
import {
  CROWN_B_PETAL_COUNT,
  CROWN_C_PETAL_COUNT,
  CROWN_E_PETAL_COUNT,
  petalHalfAngle,
  type MandalaLayout,
} from '../utils/mandalaLayout';

import { RadialPetalRing } from './RadialPetalRing';

type Props = {
  layout: MandalaLayout;
  palette: CosmicPalette;
};

export function FloralMandala({ layout, palette }: Props) {
  const { cx, cy, rMax, crown } = layout;

  const bLength = crown.bOuter - crown.bInner;
  const cLength = crown.cOuter - crown.cInner;
  const eLength = crown.eOuter - crown.eInner;
  const eSecInner = crown.eInner * 1.04;
  const eSecOuter = crown.eInner + (crown.eOuter - crown.eInner) * 0.58;

  const bHalf = petalHalfAngle(crown.bInner, crown.bOuter, bLength * 0.3, CROWN_B_PETAL_COUNT);
  const cHalf = petalHalfAngle(crown.cInner, crown.cOuter, cLength * 0.36, CROWN_C_PETAL_COUNT);
  const eHalf = petalHalfAngle(crown.eInner, crown.eOuter, eLength * 0.26, CROWN_E_PETAL_COUNT);

  const petalB = useMemo(
    () =>
      createLotusPetalPath(
        {
          innerRadius: crown.bInner,
          outerRadius: crown.bOuter,
          maxWidth: Math.min(Math.sin(bHalf) * crown.bOuter, bLength * 0.32),
        },
        'delicate',
      ),
    [crown.bInner, crown.bOuter, bHalf, bLength],
  );
  const petalC = useMemo(
    () =>
      createLotusPetalPath(
        {
          innerRadius: crown.cInner,
          outerRadius: crown.cOuter,
          maxWidth: Math.min(Math.sin(cHalf) * crown.cOuter, cLength * 0.38),
        },
        'ornamental',
      ),
    [crown.cInner, crown.cOuter, cHalf, cLength],
  );
  const petalE = useMemo(
    () =>
      createLotusPetalPath(
        {
          innerRadius: crown.eInner,
          outerRadius: crown.eOuter,
          maxWidth: Math.min(Math.sin(eHalf) * crown.eOuter, eLength * 0.28),
        },
        'elongated',
      ),
    [crown.eInner, crown.eOuter, eHalf, eLength],
  );
  const petalESecondary = useMemo(
    () =>
      createLotusPetalPath(
        {
          innerRadius: eSecInner,
          outerRadius: eSecOuter,
          maxWidth: (eSecOuter - eSecInner) * 0.3,
        },
        'delicate',
      ),
    [eSecInner, eSecOuter],
  );

  const ornamentB = useMemo(
    () =>
      createPetalOrnamentPaths(
        { innerRadius: crown.bInner, outerRadius: crown.bOuter, rMax },
        'midrib',
      ),
    [crown.bInner, crown.bOuter, rMax],
  );
  const ornamentC = useMemo(
    () =>
      createPetalOrnamentPaths(
        { innerRadius: crown.cInner, outerRadius: crown.cOuter, rMax },
        'arc',
      ),
    [crown.cInner, crown.cOuter, rMax],
  );
  const ornamentE = useMemo(
    () =>
      createPetalOrnamentPaths(
        { innerRadius: crown.eInner, outerRadius: crown.eOuter, rMax },
        'full',
      ),
    [crown.eInner, crown.eOuter, rMax],
  );

  const seedIndexes = useMemo(() => Array.from({ length: 6 }, (_, i) => i), []);
  const vesicaIndexes = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);
  const sparkleIndexes = useMemo(
    () => Array.from({ length: CROWN_B_PETAL_COUNT }, (_, i) => i),
    [],
  );

  const cOffset = Math.PI / CROWN_C_PETAL_COUNT;
  const eSecondaryOffset = Math.PI / CROWN_E_PETAL_COUNT;

  const gradB = {
    inner: palette.coreInner,
    outer: 'transparent',
    midRadius: (crown.bInner + crown.bOuter) * 0.5,
    gradientRadius: bLength * 0.85,
  };
  const gradC = {
    inner: palette.accent,
    outer: 'transparent',
    midRadius: (crown.cInner + crown.cOuter) * 0.5,
    gradientRadius: cLength * 0.9,
  };
  const gradE = {
    inner: palette.primary,
    outer: 'transparent',
    midRadius: (crown.eInner + crown.eOuter) * 0.52,
    gradientRadius: eLength * 0.88,
  };

  return (
    <Group>
      <RadialPetalRing
        cx={cx}
        cy={cy}
        path={petalE}
        count={CROWN_E_PETAL_COUNT}
        fillGradient={gradE}
        fillOpacity={0.12}
        strokeColor={palette.accent}
        strokeWidth={0.75}
        strokeOpacity={0.5}
        ornaments={ornamentE}
        ornamentColor={palette.accent}
        ornamentOpacity={0.32}
      />
      <RadialPetalRing
        cx={cx}
        cy={cy}
        path={petalESecondary}
        count={CROWN_E_PETAL_COUNT}
        angleOffset={eSecondaryOffset}
        fillColor={palette.primary}
        fillOpacity={0.1}
        strokeColor={palette.accent}
        strokeWidth={0.55}
        strokeOpacity={0.36}
      />
      <Circle
        cx={cx}
        cy={cy}
        r={crown.border}
        color={palette.accent}
        style="stroke"
        strokeWidth={0.9}
        opacity={0.45}
      />

      <Group>
        <Circle
          cx={cx}
          cy={cy}
          r={crown.dSeed}
          color={palette.primary}
          style="stroke"
          strokeWidth={0.7}
          opacity={0.26}
        />
        {seedIndexes.map((index) => {
          const a = (index / 6) * Math.PI * 2;
          const sx = cx + crown.dSeed * Math.cos(a);
          const sy = cy + crown.dSeed * Math.sin(a);
          return (
            <Circle
              key={`fol-${index}`}
              cx={sx}
              cy={sy}
              r={crown.dSeed}
              color={palette.accent}
              style="stroke"
              strokeWidth={0.55}
              opacity={0.24}
            />
          );
        })}
        {vesicaIndexes.map((index) => {
          const start = (index / 12) * Math.PI * 2;
          const vesica = buildArcPath(crown.dGuide * 0.68, start, Math.PI / 12, cx, cy);
          return (
            <Path
              key={`vesica-${index}`}
              path={vesica}
              color={palette.secondary}
              style="stroke"
              strokeWidth={0.75}
              opacity={0.24}
            />
          );
        })}
        <Circle
          cx={cx}
          cy={cy}
          r={crown.dGuide}
          color={palette.ring}
          style="stroke"
          strokeWidth={0.5}
          opacity={0.12}
        />
      </Group>

      <RadialPetalRing
        cx={cx}
        cy={cy}
        path={petalC}
        count={CROWN_C_PETAL_COUNT}
        angleOffset={cOffset}
        fillGradient={gradC}
        fillOpacity={0.18}
        strokeColor={palette.accent}
        strokeWidth={0.65}
        strokeOpacity={0.56}
        ornaments={ornamentC}
        ornamentColor={palette.primary}
        ornamentOpacity={0.34}
      />

      <RadialPetalRing
        cx={cx}
        cy={cy}
        path={petalB}
        count={CROWN_B_PETAL_COUNT}
        fillGradient={gradB}
        fillOpacity={0.16}
        strokeColor={palette.accent}
        strokeWidth={0.6}
        strokeOpacity={0.52}
        ornaments={ornamentB}
        ornamentColor={palette.accent}
        ornamentOpacity={0.3}
      />

      {sparkleIndexes.map((index) => {
        const angle = (index / CROWN_B_PETAL_COUNT) * Math.PI * 2;
        const sx = cx + crown.bInner * 1.02 * Math.cos(angle);
        const sy = cy + crown.bInner * 1.02 * Math.sin(angle);
        return (
          <Circle
            key={`sparkle-${index}`}
            cx={sx}
            cy={sy}
            r={1.2}
            color={palette.coreInner}
            opacity={0.35}
          />
        );
      })}

      <Group>
        <Circle
          cx={cx}
          cy={cy}
          r={crown.aOuter * 0.92}
          color={palette.accent}
          style="stroke"
          strokeWidth={0.75}
          opacity={0.4}
        />
        <Circle
          cx={cx}
          cy={cy}
          r={crown.aOuter * 0.62}
          color={palette.primary}
          style="stroke"
          strokeWidth={0.5}
          opacity={0.32}
        />
        <Circle cx={cx} cy={cy} r={crown.aOuter} opacity={0.85}>
          <RadialGradient
            c={vec(cx, cy)}
            r={crown.aOuter}
            colors={[palette.coreInner, palette.coreOuter, 'transparent']}
          />
        </Circle>
        <Circle cx={cx} cy={cy} r={crown.aOuter * 0.35} color={palette.coreInner} opacity={0.88} />
        <Circle cx={cx} cy={cy} r={1.8} color="#ffffff" opacity={0.5} />
      </Group>
    </Group>
  );
}