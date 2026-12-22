import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import type { ReducedMotionMode } from '../types';

export function useReducedMotionSetting(mode: ReducedMotionMode): boolean {
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    if (mode === 'on') {
      return;
    }
    if (mode === 'off') {
      return;
    }
    void AccessibilityInfo.isReduceMotionEnabled().then(setSystemReduced);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReduced);
    return () => sub.remove();
  }, [mode]);

  if (mode === 'on') {
    return true;
  }
  if (mode === 'off') {
    return false;
  }
  return systemReduced;
}