import { useClock } from '@shopify/react-native-skia/lib/module/external/reanimated/interpolators';
import { useDerivedValue } from 'react-native-reanimated';

export function useChakraBreathPhase(breathSpeed: number, paused: boolean) {
  const clock = useClock();

  return useDerivedValue(() => {
    'worklet';
    if (paused || breathSpeed <= 0) {
      return 0;
    }
    const t = clock.value / 1000;
    return (Math.sin(t * breathSpeed * Math.PI * 2) + 1) * 0.5;
  });
}