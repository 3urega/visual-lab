export type ParameterDefinition<K extends string = string> =
  | {
      key: K;
      label: string;
      type: 'number';
      min: number;
      max: number;
      step?: number;
    }
  | {
      key: K;
      label: string;
      type: 'boolean';
    }
  | {
      key: K;
      label: string;
      type: 'color';
    }
  | {
      key: K;
      label: string;
      type: 'enum';
      options: { value: string; label: string }[];
    };