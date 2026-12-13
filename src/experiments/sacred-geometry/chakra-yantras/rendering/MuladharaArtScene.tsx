import { ChakraArtScene } from './ChakraArtScene';
import type { ArtAssetKind, ArtConceptId } from '../types';

type Props = {
  width: number;
  height: number;
  concept: ArtConceptId;
  assetKind: ArtAssetKind;
  previewScale: number;
};

/** @deprecated Usar `ChakraArtScene` con `chakraId`. */
export function MuladharaArtScene(props: Props) {
  return <ChakraArtScene chakraId="muladhara" {...props} />;
}