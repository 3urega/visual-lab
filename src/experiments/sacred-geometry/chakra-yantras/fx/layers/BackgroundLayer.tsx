import { LinearGradient, Rect, vec } from '@shopify/react-native-skia';

type Props = {
  width: number;
  height: number;
};

export function BackgroundLayer({ width, height }: Props) {
  return (
    <>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(width * 0.5, 0)}
          end={vec(width * 0.5, height)}
          colors={['#0c0608', '#140a0c', '#08040a']}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={height} opacity={0.55}>
        <LinearGradient
          start={vec(0, height * 0.5)}
          end={vec(width, height * 0.5)}
          colors={['#1a0808', '#120608', '#1a0808']}
        />
      </Rect>
    </>
  );
}