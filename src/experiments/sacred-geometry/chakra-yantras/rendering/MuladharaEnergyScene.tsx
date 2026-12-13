import { Canvas, useImage } from '@shopify/react-native-skia';
import { useMemo } from 'react';

import { useCanvasKitReady } from '@/core/skia/canvasKitReady';

import { MULADHARA_MASTER_KEYED } from '../fxAssets';
import { AmbientAuraLayer } from '../fx/layers/AmbientAuraLayer';
import { BackgroundLayer } from '../fx/layers/BackgroundLayer';
import { CoreRadianceLayer } from '../fx/layers/CoreRadianceLayer';
import { EmissiveArtworkLayer } from '../fx/layers/EmissiveArtworkLayer';
import { HighlightLayer } from '../fx/layers/HighlightLayer';
import { ParticleLayer } from '../fx/layers/ParticleLayer';
import { PlasmaLayer } from '../fx/layers/PlasmaLayer';
import { computeArtworkLayout } from '../fx/muladharaArtworkLayout';
import { useMuladharaEnergyAnimation } from '../hooks/useMuladharaEnergyAnimation';
import { useMuladharaParticleUniforms } from '../hooks/useMuladharaParticleUniforms';
import { useMuladharaPlasmaUniforms } from '../hooks/useMuladharaPlasmaUniforms';
import type { ChakraYantrasParams } from '../types';

type Props = {
  width: number;
  height: number;
  parameters: ChakraYantrasParams;
};

export function MuladharaEnergyScene({ width, height, parameters }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const artwork = useImage(MULADHARA_MASTER_KEYED);

  const layout = useMemo(
    () => computeArtworkLayout(width, height, parameters.artworkScale),
    [width, height, parameters.artworkScale],
  );

  const phases = useMuladharaEnergyAnimation({
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    energyPulseSpeed: parameters.energyPulseSpeed,
    paused: parameters.paused,
  });

  const particleUniforms = useMuladharaParticleUniforms({
    width,
    height,
    layout,
    particleDensity: parameters.particleDensity,
    particleSpeed: parameters.particleSpeed,
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    paused: parameters.paused,
    breath: phases.breath,
  });

  const plasmaUniforms = useMuladharaPlasmaUniforms({
    width,
    height,
    layout,
    plasmaIntensity: parameters.plasmaIntensity,
    plasmaSpeed: parameters.plasmaSpeed,
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    paused: parameters.paused,
    breath: phases.breath,
  });

  if (!canvasKitReady || !artwork) {
    return null;
  }

  return (
    <Canvas style={{ width, height }}>
      <BackgroundLayer width={width} height={height} />
      <AmbientAuraLayer
        layout={layout}
        auraIntensity={parameters.auraIntensity}
        bloomIntensity={parameters.bloomIntensity}
        primaryColor={parameters.primaryColor}
        goldColor={parameters.goldColor}
        breath={phases.breath}
      />
      <CoreRadianceLayer
        layout={layout}
        coreIntensity={parameters.coreIntensity}
        bloomIntensity={parameters.bloomIntensity}
        auraIntensity={parameters.auraIntensity}
        primaryColor={parameters.primaryColor}
        goldColor={parameters.goldColor}
        breath={phases.breath}
      />
      <PlasmaLayer
        width={width}
        height={height}
        layout={layout}
        plasmaIntensity={parameters.plasmaIntensity}
        uniforms={plasmaUniforms}
      />
      <EmissiveArtworkLayer
        image={artwork}
        layout={layout}
        coreIntensity={parameters.coreIntensity}
        bloomIntensity={parameters.bloomIntensity}
        breath={phases.breath}
        coreFlicker={phases.coreFlicker}
      />
      <ParticleLayer
        width={width}
        height={height}
        particleDensity={parameters.particleDensity}
        uniforms={particleUniforms}
      />
      <HighlightLayer
        layout={layout}
        coreIntensity={parameters.coreIntensity}
        bloomIntensity={parameters.bloomIntensity}
        goldColor={parameters.goldColor}
        primaryColor={parameters.primaryColor}
        breath={phases.breath}
        ringWave={phases.ringWave}
        coreFlicker={phases.coreFlicker}
      />
    </Canvas>
  );
}