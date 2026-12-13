import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import type { ParameterDefinition } from '@/core/ParameterDefinition';
import { theme } from '@/theme';

type Props = {
  definitions: ParameterDefinition[];
  parameters: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
};

function clampNumber(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function NumberControl({
  definition,
  value,
  onChange,
}: {
  definition: Extract<ParameterDefinition, { type: 'number' }>;
  value: number;
  onChange: (value: number) => void;
}) {
  const step = definition.step ?? 1;
  const decimals = step < 1 ? String(step).split('.')[1]?.length ?? 1 : 0;

  return (
    <View style={styles.numberRow}>
      <Pressable
        onPress={() => onChange(clampNumber(value - step, definition.min, definition.max))}
        style={styles.stepButton}
      >
        <Text style={styles.stepButtonText}>−</Text>
      </Pressable>
      <Text style={styles.numberValue}>{value.toFixed(decimals)}</Text>
      <Pressable
        onPress={() => onChange(clampNumber(value + step, definition.min, definition.max))}
        style={styles.stepButton}
      >
        <Text style={styles.stepButtonText}>+</Text>
      </Pressable>
    </View>
  );
}

export function ParameterPanel({ definitions, parameters, onChange }: Props) {
  return (
    <View style={styles.root}>
      {definitions.map((definition) => {
        const raw = parameters[definition.key];
        return (
          <View key={definition.key} style={styles.row}>
            <Text style={styles.label}>{definition.label}</Text>
            {definition.type === 'number' && typeof raw === 'number' ? (
              <NumberControl
                definition={definition}
                value={raw}
                onChange={(value) => onChange(definition.key, value)}
              />
            ) : null}
            {definition.type === 'boolean' && typeof raw === 'boolean' ? (
              <Switch
                value={raw}
                onValueChange={(value) => onChange(definition.key, value)}
                trackColor={{ false: theme.colors.surfaceElevated, true: theme.colors.accent }}
              />
            ) : null}
            {definition.type === 'enum' && typeof raw === 'string' ? (
              <View style={styles.chips}>
                {definition.options.map((option) => {
                  const active = option.value === raw;
                  return (
                    <Pressable
                      key={option.value}
                      onPress={() => onChange(definition.key, option.value)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}
            {definition.type === 'color' && typeof raw === 'string' ? (
              <View style={styles.colorRow}>
                <View style={[styles.colorSwatch, { backgroundColor: raw }]} />
                <Text style={styles.colorHex}>{raw}</Text>
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: 12,
  },
  row: {
    gap: 6,
  },
  label: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepButton: {
    width: 36,
    height: 32,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  stepButtonText: {
    color: theme.colors.text,
    fontSize: 18,
    lineHeight: 20,
  },
  numberValue: {
    ...theme.typography.micro,
    color: theme.colors.metrics,
    minWidth: 48,
    textAlign: 'center',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chipActive: {
    borderColor: theme.colors.accent,
    backgroundColor: 'rgba(122, 168, 255, 0.12)',
  },
  chipText: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
  },
  chipTextActive: {
    color: theme.colors.accent,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorSwatch: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  colorHex: {
    ...theme.typography.micro,
    color: theme.colors.text,
  },
});