import type { VisualExperiment } from '@/core/Experiment';

import { ChakraMotionRuntimeComponent } from './Component';
import { chakraMotionRuntimeDefaults } from './defaultParameters';
import { chakraMotionRuntimeMeta } from './meta';
import type { ChakraMotionLabParams } from './types';

export type { ChakraMotionId, ChakraMotionLabParams, QualityTier, SequenceEndReason } from './types';
export { getChakraMotionProfile, listChakraMotionProfiles } from './profiles/registry';
export type { ChakraMotionProfile } from './profiles/types';
export { useSceneClock } from './runtime/useSceneClock';
export { useSequence } from './runtime/useSequence';
export { useSceneActivity } from './runtime/useSceneActivity';
export { clamp01, easeInOutCubic, segment } from './runtime/timeline';

export const chakraMotionRuntime: VisualExperiment<ChakraMotionLabParams> = {
  ...chakraMotionRuntimeMeta,
  defaultParameters: chakraMotionRuntimeDefaults,
  builtinPresets: [],
  parameterDefinitions: [
    {
      key: 'chakra',
      label: 'Perfil',
      type: 'enum',
      options: [
        { value: 'muladhara', label: '1 — Muladhara' },
        { value: 'svadhisthana', label: '2 — Svadhisthana' },
      ],
    },
    { key: 'paused', label: 'Pausar reloj', type: 'boolean' },
    {
      key: 'speed',
      label: 'Velocidad reloj',
      type: 'number',
      min: 0.25,
      max: 2.5,
      step: 0.05,
    },
    {
      key: 'reducedMotion',
      label: 'Movimiento reducido',
      type: 'enum',
      options: [
        { value: 'system', label: 'Sistema' },
        { value: 'on', label: 'Forzar ON' },
        { value: 'off', label: 'Forzar OFF' },
      ],
    },
    {
      key: 'quality',
      label: 'Calidad',
      type: 'enum',
      options: [
        { value: 'auto', label: 'Auto (balanced en B1)' },
        { value: 'high', label: 'High' },
        { value: 'balanced', label: 'Balanced' },
        { value: 'low', label: 'Low' },
      ],
    },
    {
      key: 'sequenceDurationSec',
      label: 'Duración secuencia (s)',
      type: 'number',
      min: 4,
      max: 60,
      step: 1,
    },
    { key: 'showSequenceHud', label: 'HUD secuencia', type: 'boolean' },
  ],
  Component: ChakraMotionRuntimeComponent,
};