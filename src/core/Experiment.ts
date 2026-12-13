import type { ReactNode } from 'react';

import type { ParameterDefinition } from './ParameterDefinition';
import type { BuiltinPreset } from './presets';

export type ExperimentFamily =
  | 'particles'
  | 'geometry'
  | 'light'
  | 'shaders'
  | 'motion'
  | 'interaction'
  | 'foundation';

export interface ExperimentComponentProps<P> {
  parameters: P;
  width: number;
  height: number;
  onParametersChange?: (patch: Partial<P>) => void;
}

export interface VisualExperiment<P extends Record<string, unknown>> {
  id: string;
  name: string;
  description: string;
  family: ExperimentFamily;
  tags: string[];
  defaultParameters: P;
  parameterDefinitions: ParameterDefinition<keyof P & string>[];
  resolveParameterDefinitions?: (params: P) => ParameterDefinition<keyof P & string>[];
  builtinPresets: BuiltinPreset<P>[];
  Component: (props: ExperimentComponentProps<P>) => ReactNode;
}