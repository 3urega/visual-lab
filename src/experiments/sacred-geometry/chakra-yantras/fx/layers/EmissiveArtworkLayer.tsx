import { Blur, Circle, Group, Image, RadialGradient, vec } from '@shopify/react-native-skia';
import type { SkImage } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import { ENERGY_RING_RADIUS, type ArtworkLayout } from '../muladharaArtworkLayout';

type Props = {
  image: SkImage | null;
  layout: ArtworkLayout;
  coreIntensity: number;
  bloomIntensity: number;
  breath: SharedValue<number>;
  coreFlicker: SharedValue<number>;
};

/**
 * Emisión que sigue la silueta del PNG (blurs del propio arte) + capa nítida.
 */
export function EmissiveArtworkLayer({
  image,
  layout,
  coreIntensity,
  bloomIntensity,
  breath,
  coreFlicker,
}: Props) {
  if (!image) {
    return null;
  }

  const { x, y, size, cx, cy } = layout;
  const pad = size * 0.015;
  const half = size / 2;
  const coreR = half * ENERGY_RING_RADIUS.core;

  const haloStrength = useDerivedValue(
    () => 0.42 + breath.value * 0.18 + coreIntensity * 0.25 + coreFlicker.value * 0.12,
  );
  const surfaceGleam = useDerivedValue(
    () => 0.08 + breath.value * 0.06 + coreFlicker.value * 0.14,
  );

  const b1 = Math.max(4, bloomIntensity * 0.32);
  const b2 = Math.max(8, bloomIntensity * 0.58);
  const b3 = Math.max(14, bloomIntensity * 0.95);

  const imageBox = { x, y, width: size, height: size };
  const expanded = {
    x: x - pad,
    y: y - pad,
    width: size + pad * 2,
    height: size + pad * 2,
  };

  return (
    <Group>
      <Group opacity={haloStrength}>
        <Image image={image} {...expanded} fit="contain" opacity={0.72}>
          <Blur blur={b1} />
        </Image>
        <Image image={image} {...expanded} fit="contain" opacity={0.48}>
          <Blur blur={b2} />
        </Image>
        <Image image={image} {...imageBox} fit="contain" opacity={0.32}>
          <Blur blur={b3} />
        </Image>
      </Group>

      <Image image={image} {...imageBox} fit="contain" />

      <Circle cx={cx} cy={cy} r={coreR * 1.15} opacity={surfaceGleam}>
        <RadialGradient
          c={vec(cx, cy)}
          r={coreR * 1.2}
          colors={['#ffffff90', '#f0c87850', '#00000000']}
          positions={[0, 0.45, 1]}
        />
        <Blur blur={Math.max(2, b1 * 0.35)} />
      </Circle>
    </Group>
  );
}