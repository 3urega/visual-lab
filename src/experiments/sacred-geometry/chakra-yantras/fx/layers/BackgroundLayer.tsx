import { Blur, Circle, LinearGradient, Rect, RadialGradient, vec } from '@shopify/react-native-skia';

type Props = {
  width: number;
  height: number;
  primaryColor: string;
};

export function BackgroundLayer({ width, height, primaryColor }: Props) {
  const cx = width / 2;
  const cy = height / 2;
  const vignetteR = Math.max(width, height) * 0.72;

  return (
    <>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(width * 0.5, 0)}
          end={vec(width * 0.5, height)}
          colors={['#0a0508', '#12080c', '#08040a']}
        />
      </Rect>
      <Circle cx={cx} cy={cy} r={vignetteR} opacity={0.42}>
        <RadialGradient
          c={vec(cx, cy)}
          r={vignetteR}
          colors={['#00000000', '#000000cc']}
          positions={[0.35, 1]}
        />
      </Circle>
      <Circle cx={cx} cy={cy} r={Math.min(width, height) * 0.45} opacity={0.18}>
        <RadialGradient
          c={vec(cx, cy)}
          r={Math.min(width, height) * 0.45}
          colors={[`${primaryColor}30`, '#00000000']}
          positions={[0, 1]}
        />
        <Blur blur={24} />
      </Circle>
    </>
  );
}