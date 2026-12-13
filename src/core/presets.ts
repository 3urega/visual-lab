export type BuiltinPreset<P> = {
  id: string;
  name: string;
  description?: string;
  parameters: P;
};

export type UserPreset<P> = {
  id: string;
  experimentId: string;
  name: string;
  parameters: P;
  createdAt: string;
  schemaVersion: 1;
};