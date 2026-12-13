import { Group, Image } from '@shopify/react-native-skia';
import type { SkImage } from '@shopify/react-native-skia';

import type { ArtworkLayout } from '../muladharaArtworkLayout';

type Props = {
  image: SkImage | null;
  layout: ArtworkLayout;
};

export function ChakraArtworkLayer({ image, layout }: Props) {
  if (!image) {
    return null;
  }

  return (
    <Group>
      <Image
        image={image}
        x={layout.x}
        y={layout.y}
        width={layout.size}
        height={layout.size}
        fit="contain"
      />
    </Group>
  );
}