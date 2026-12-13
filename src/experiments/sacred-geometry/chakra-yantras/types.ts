export type ChakraYantraId = 'muladhara';

/** Imagen en escena solo vía preset compare-lineup (composición explícita). */
export type ReferenceMode = 'seven-lineup';

export type GeometrySource =
  | 'procedural'
  | 'svg-variant'
  | 'svg-compare'
  | 'art-compare'
  | 'art-concept';

export type ArtConceptId = 'a' | 'b' | 'c' | 'c2';

export type ArtAssetKind = 'isolated' | 'ambient';

export type SvgVariantId = 'a' | 'b' | 'c' | 'c1' | 'c2' | 'c3';

export type SvgCompareSet = 'abc' | 'c-refine';

export type ChakraYantrasParams = {
  chakraId: ChakraYantraId;
  geometrySource: GeometrySource;
  svgVariant: SvgVariantId;
  svgCompareSet: SvgCompareSet;
  svgPreviewScale: number;
  artConcept: ArtConceptId;
  artAssetKind: ArtAssetKind;
  showReferenceOverlay: boolean;
  referenceMode: ReferenceMode;
  referenceOpacity: number;
  geometryScale: number;
  petalLength: number;
  squareSize: number;
  ringThickness: number;
  /** G1: trazo plano sin blur ni animación ligada al render. */
  geometryOnly: boolean;
  glowIntensity: number;
  breathSpeed: number;
  primaryColor: string;
  goldColor: string;
  paused: boolean;
};