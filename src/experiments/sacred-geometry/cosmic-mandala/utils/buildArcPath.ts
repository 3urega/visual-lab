import { Skia } from '@shopify/react-native-skia';

/** Arco circular en coordenadas locales (centro en 0,0). */
export function buildArcPath(
  radius: number,
  startAngle: number,
  sweepAngle: number,
  cx = 0,
  cy = 0,
) {
  const startX = cx + radius * Math.cos(startAngle);
  const startY = cy + radius * Math.sin(startAngle);
  const endAngle = startAngle + sweepAngle;
  const endX = cx + radius * Math.cos(endAngle);
  const endY = cy + radius * Math.sin(endAngle);
  const largeArc = Math.abs(sweepAngle) > Math.PI ? 1 : 0;
  const sweep = sweepAngle > 0 ? 1 : 0;

  const svg = `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${endX} ${endY}`;
  return Skia.Path.MakeFromSVGString(svg) ?? Skia.Path.Make();
}