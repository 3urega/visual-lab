import { StyleSheet, View } from 'react-native';

import type { ExperimentComponentProps } from '@/core/Experiment';

import { useChakraBreathPhase } from './hooks/useChakraYantraAnimation';
import { ReferenceCompareOverlay } from './layers/ReferenceCompareOverlay';
import { ChakraArtCompareScene } from './rendering/ChakraArtCompareScene';
import { ChakraArtScene } from './rendering/ChakraArtScene';
import { ChakraEnergyScene } from './rendering/ChakraEnergyScene';
import { MuladharaScene } from './rendering/MuladharaScene';
import { MuladharaSvgCompareScene } from './rendering/MuladharaSvgCompareScene';
import { MuladharaSvgScene } from './rendering/MuladharaSvgScene';
import type { ChakraYantrasParams } from './types';

export function ChakraYantrasComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<ChakraYantrasParams>) {
  const breathPhase = useChakraBreathPhase(parameters.breathSpeed, parameters.paused);

  if (width <= 0 || height <= 0) {
    return null;
  }

  const renderCore = () => {
    if (parameters.geometrySource === 'art-compare') {
      return (
        <ChakraArtCompareScene
          chakraId={parameters.chakraId}
          width={width}
          height={height}
          assetKind={parameters.artAssetKind}
          previewScale={parameters.svgPreviewScale}
        />
      );
    }
    if (parameters.geometrySource === 'art-concept') {
      return (
        <ChakraArtScene
          chakraId={parameters.chakraId}
          width={width}
          height={height}
          concept={parameters.artConcept}
          assetKind={parameters.artAssetKind}
          previewScale={parameters.svgPreviewScale}
        />
      );
    }
    if (parameters.geometrySource === 'energy-fx') {
      return (
        <ChakraEnergyScene width={width} height={height} parameters={parameters} />
      );
    }
    if (parameters.geometrySource === 'svg-compare') {
      return (
        <MuladharaSvgCompareScene
          width={width}
          height={height}
          previewScale={parameters.svgPreviewScale}
          compareSet={parameters.svgCompareSet}
        />
      );
    }
    if (parameters.geometrySource === 'svg-variant') {
      return (
        <MuladharaSvgScene
          width={width}
          height={height}
          variant={parameters.svgVariant}
          previewScale={parameters.svgPreviewScale}
        />
      );
    }
    return (
      <MuladharaScene
        width={width}
        height={height}
        parameters={parameters}
        breathPhase={breathPhase}
      />
    );
  };

  return (
    <View style={styles.root}>
      {renderCore()}
      {parameters.showReferenceOverlay &&
      !parameters.geometryOnly &&
      parameters.geometrySource === 'procedural' &&
      parameters.referenceMode === 'seven-lineup' ? (
        <ReferenceCompareOverlay
          width={width}
          height={height}
          referenceOpacity={parameters.referenceOpacity}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0608',
  },
});