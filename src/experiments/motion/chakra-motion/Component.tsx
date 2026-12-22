import { useCallback, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import type { ExperimentComponentProps } from '@/core/Experiment';

import { DemoOverlay } from './demos/DemoOverlay';
import { getChakraMotionProfile } from './profiles/registry';
import { RuntimeProbeScene } from './scenes/RuntimeProbeScene';
import { useQualityTier } from './runtime/useQualityTier';
import { useSceneActivity } from './runtime/useSceneActivity';
import { useSceneClock } from './runtime/useSceneClock';
import { useSequence } from './runtime/useSequence';
import type { ChakraMotionLabParams, SequenceEndReason } from './types';

const CHAKRA_LABEL: Record<ChakraMotionLabParams['chakra'], string> = {
  muladhara: 'Muladhara',
  svadhisthana: 'Svadhisthana',
};

export function ChakraMotionRuntimeComponent({
  parameters,
  width,
  height,
}: ExperimentComponentProps<ChakraMotionLabParams>) {
  const profile = useMemo(() => getChakraMotionProfile(parameters.chakra), [parameters.chakra]);
  const speedSv = useSharedValue(parameters.speed);

  useEffect(() => {
    speedSv.value = parameters.speed;
  }, [parameters.speed, speedSv]);

  const { running, reduced } = useSceneActivity({
    paused: parameters.paused,
    reducedMotion: parameters.reducedMotion,
  });

  const { clock, reset } = useSceneClock({ running, speed: speedSv });
  const quality = useQualityTier({ requested: parameters.quality });

  const [endReason, setEndReason] = useState<SequenceEndReason | null>(null);

  const onComplete = useCallback((reason: SequenceEndReason) => {
    setEndReason(reason);
  }, []);

  const { progress, restart, finish } = useSequence({
    durationSec: parameters.sequenceDurationSec,
    clock,
    resetClock: reset,
    reducedMotion: reduced,
    onComplete,
  });

  const handleRestart = useCallback(() => {
    setEndReason(null);
    restart();
  }, [restart]);

  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <View style={{ width, height }}>
      <RuntimeProbeScene
        width={width}
        height={height}
        clock={clock}
        progress={progress}
        profile={profile}
      />
      {parameters.showSequenceHud ? (
        <DemoOverlay
          chakraLabel={CHAKRA_LABEL[parameters.chakra]}
          running={running}
          paused={parameters.paused}
          reduced={reduced}
          qualityTier={quality.tier}
          endReason={endReason}
          onRestart={handleRestart}
          onFinish={finish}
        />
      ) : null}
    </View>
  );
}