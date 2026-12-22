import { useAppActive } from './useAppActive';
import type { ReducedMotionMode } from '../types';
import { useReducedMotionSetting } from './useReducedMotionSetting';

type Options = {
  paused: boolean;
  reducedMotion: ReducedMotionMode;
};

export function useSceneActivity({ paused, reducedMotion }: Options) {
  const appActive = useAppActive();
  const reduced = useReducedMotionSetting(reducedMotion);
  const running = !paused && appActive && !reduced;

  return { running, appActive, reduced };
}