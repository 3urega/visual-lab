import { Canvas, useImage } from '@shopify/react-native-skia';
import { useMemo } from 'react';

import { useCanvasKitReady } from '@/core/skia/canvasKitReady';

import { getChakraMasterKeyed } from '../fxAssets';
import {
  computeArtworkLayout,
  getChakraEnergyLayoutProfile,
} from '../fx/chakraArtworkLayout';
import { AmbientAuraLayer } from '../fx/layers/AmbientAuraLayer';
import { BackgroundLayer } from '../fx/layers/BackgroundLayer';
import { CoreRadianceLayer } from '../fx/layers/CoreRadianceLayer';
import { EmissiveArtworkLayer } from '../fx/layers/EmissiveArtworkLayer';
import { HighlightLayer } from '../fx/layers/HighlightLayer';
import { ParticleLayer } from '../fx/layers/ParticleLayer';
import { PlasmaLayer } from '../fx/layers/PlasmaLayer';
import { useMuladharaEnergyAnimation } from '../hooks/useMuladharaEnergyAnimation';
import { useMuladharaParticleUniforms } from '../hooks/useMuladharaParticleUniforms';
import { useMuladharaPlasmaUniforms } from '../hooks/useMuladharaPlasmaUniforms';
import type { ChakraYantrasParams } from '../types';

type Props = {
  width: number;
  height: number;
  parameters: ChakraYantrasParams;
};

/** Stack FX-01–03 compartido: asset keyed + paleta por `chakraId`. */
export function ChakraEnergyScene({ width, height, parameters }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const profile = getChakraEnergyLayoutProfile(parameters.chakraId);
  const artwork = useImage(getChakraMasterKeyed(parameters.chakraId));

  const effectiveArtworkScale = parameters.artworkScale * profile.artworkScaleFactor;

  const layout = useMemo(
    () => computeArtworkLayout(width, height, effectiveArtworkScale),
    [width, height, effectiveArtworkScale],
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
    primaryColor: parameters.primaryColor,
    goldColor: parameters.goldColor,
    particleDensity: parameters.particleDensity,
    particleSpeed: parameters.particleSpeed,
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    paused: parameters.paused,
    breath: phases.breath,
    particleVisibilityScale: profile.particleVisibilityScale,
  });

  const plasmaUniforms = useMuladharaPlasmaUniforms({
    width,
    height,
    layout,
    primaryColor: parameters.primaryColor,
    goldColor: parameters.goldColor,
    plasmaIntensity: parameters.plasmaIntensity,
    plasmaSpeed: parameters.plasmaSpeed,
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    paused: parameters.paused,
  });

  if (!canvasKitReady || !artwork) {
    return null;
  }

  return (
    <Canvas style={{ width, height }}>
      <BackgroundLayer width={width} height={height} primaryColor={parameters.primaryColor} />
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
        ringRadius={profile.ringRadius}
        coreIntensity={parameters.coreIntensity}
        centerBrightnessScale={parameters.centerBrightnessScale}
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
        ringRadius={profile.ringRadius}
        coreIntensity={parameters.coreIntensity}
        centerBrightnessScale={parameters.centerBrightnessScale}
        bloomIntensity={parameters.bloomIntensity}
        goldColor={parameters.goldColor}
        breath={phases.breath}
        coreFlicker={phases.coreFlicker}
      />
      <HighlightLayer
        layout={layout}
        energyLayout={profile}
        coreIntensity={parameters.coreIntensity}
        centerBrightnessScale={parameters.centerBrightnessScale}
        bloomIntensity={parameters.bloomIntensity}
        goldColor={parameters.goldColor}
        primaryColor={parameters.primaryColor}
        breath={phases.breath}
        ringWave={phases.ringWave}
        coreFlicker={phases.coreFlicker}
      />
      <ParticleLayer
        width={width}
        height={height}
        particleDensity={parameters.particleDensity}
        uniforms={particleUniforms}
      />
    </Canvas>
  );
}