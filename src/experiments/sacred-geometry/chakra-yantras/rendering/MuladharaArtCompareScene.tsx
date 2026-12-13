import { ChakraArtCompareScene } from './ChakraArtCompareScene';
import type { ArtAssetKind } from '../types';

type Props = {
  width: number;
  height: number;
  assetKind: ArtAssetKind;
  previewScale: number;
};

/** @deprecated Usar `ChakraArtCompareScene` con `chakraId`. */
export function MuladharaArtCompareScene(props: Props) {
  return <ChakraArtCompareScene chakraId="muladhara" {...props} />;
}