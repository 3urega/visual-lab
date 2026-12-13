import { useClock } from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

export type MuladharaEnergyPhases = {
  breath: SharedValue<number>;
  ringWave: SharedValue<number>;
  coreFlicker: SharedValue<number>;
};

type Options = {
  overallAnimationSpeed: number;
  energyPulseSpeed: number;
  paused: boolean;
};

export function useMuladharaEnergyAnimation({
  overallAnimationSpeed,
  energyPulseSpeed,
  paused,
}: Options): MuladharaEnergyPhases {
  const clock = useClock();

  const breath = useDerivedValue(() => {
    'worklet';
    if (paused || overallAnimationSpeed <= 0) {
      return 0.5;
    }
    const t = (clock.value / 1000) * overallAnimationSpeed;
    return (Math.sin(t * 0.35 * Math.PI * 2) + 1) * 0.5;
  });

  const ringWave = useDerivedValue(() => {
    'worklet';
    if (paused || energyPulseSpeed <= 0) {
      return 0;
    }
    const t = (clock.value / 1000) * energyPulseSpeed;
    return (Math.sin(t * Math.PI * 2) + 1) * 0.5;
  });

  const coreFlicker = useDerivedValue(() => {
    'worklet';
    if (paused || overallAnimationSpeed <= 0) {
      return 0;
    }
    const t = (clock.value / 1000) * overallAnimationSpeed;
    const s = Math.sin(t * 2.1 * Math.PI * 2);
    return s > 0.92 ? (s - 0.92) / 0.08 : 0;
  });

  return { breath, ringWave, coreFlicker };
}