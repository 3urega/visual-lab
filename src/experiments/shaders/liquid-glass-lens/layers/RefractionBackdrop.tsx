import {
  Circle,
  Group,
  LinearGradient,
  Line,
  Path,
  Rect,
  Skia,
  vec,
} from '@shopify/react-native-skia';

type RefractionBackdropProps = {
  width: number;
  height: number;
};

/** Fondo contrastado (declarativo) — útil como fallback si el shader aún no está listo. */
export function RefractionBackdrop({ width, height }: RefractionBackdropProps) {
  if (width <= 0 || height <= 0) {
    return null;
  }

  const w = width;
  const h = height;
  const ringR = Math.min(w, h) * 0.32;

  const curveA = Skia.Path.MakeFromSVGString(
    `M ${w * 0.05} ${h * 0.55} Q ${w * 0.35} ${h * 0.15} ${w * 0.95} ${h * 0.45}`,
  );
  const curveB = Skia.Path.MakeFromSVGString(
    `M ${w * 0.1} ${h * 0.85} Q ${w * 0.5} ${h * 0.65} ${w * 0.9} ${h * 0.9}`,
  );

  const vLines = [1, 2, 3, 4, 5].map((i) => {
    const x = (w / 6) * i;
    return { x, key: `v-${i}` };
  });
  const hLines = [1, 2, 3, 4, 5].map((j) => {
    const y = (h / 6) * j;
    return { y, key: `h-${j}` };
  });

  return (
    <Group>
      <Rect x={0} y={0} width={w} height={h}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(w, h)}
          colors={['#0a0e1c', '#121a2e', '#1a1028']}
        />
      </Rect>

      <Circle cx={w * 0.22} cy={h * 0.28} r={w * 0.18} color="rgba(46,74,138,0.35)" />
      <Circle cx={w * 0.78} cy={h * 0.35} r={w * 0.22} color="rgba(58,138,122,0.3)" />
      <Circle cx={w * 0.55} cy={h * 0.72} r={w * 0.2} color="rgba(138,90,46,0.28)" />

      {curveA ? (
        <Path
          path={curveA}
          style="stroke"
          strokeWidth={2}
          color="rgba(201,212,255,0.45)"
        />
      ) : null}
      {curveB ? (
        <Path
          path={curveB}
          style="stroke"
          strokeWidth={2}
          color="rgba(255,184,138,0.4)"
        />
      ) : null}

      <Circle
        cx={w * 0.5}
        cy={h * 0.5}
        r={ringR}
        style="stroke"
        strokeWidth={3}
        color="rgba(232,197,107,0.35)"
      />

      <Circle cx={w * 0.68} cy={h * 0.22} r={4} color="rgba(255,255,255,0.85)" />
      <Circle cx={w * 0.32} cy={h * 0.68} r={5} color="rgba(255,255,255,0.85)" />
      <Circle cx={w * 0.82} cy={h * 0.78} r={3} color="rgba(255,255,255,0.85)" />

      {vLines.map(({ x, key }) => (
        <Line
          key={key}
          p1={vec(x, 0)}
          p2={vec(x, h)}
          strokeWidth={1}
          color="rgba(106,122,176,0.2)"
        />
      ))}
      {hLines.map(({ y, key }) => (
        <Line
          key={key}
          p1={vec(0, y)}
          p2={vec(w, y)}
          strokeWidth={1}
          color="rgba(106,122,176,0.2)"
        />
      ))}
    </Group>
  );
}