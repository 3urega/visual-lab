import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { BuiltinPreset } from '@/core/presets';
import { theme } from '@/theme';

type Props<P extends Record<string, unknown>> = {
  presets: BuiltinPreset<P>[];
  activePresetId: string | null;
  onSelect: (preset: BuiltinPreset<P>) => void;
};

export function PresetPicker<P extends Record<string, unknown>>({
  presets,
  activePresetId,
  onSelect,
}: Props<P>) {
  if (presets.length === 0) {
    return null;
  }

  return (
    <View style={styles.root}>
      <Text style={styles.heading}>Presets</Text>
      <View style={styles.list}>
        {presets.map((preset) => {
          const active = preset.id === activePresetId;
          return (
            <Pressable
              key={preset.id}
              onPress={() => onSelect(preset)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{preset.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: 8,
  },
  heading: {
    ...theme.typography.micro,
    color: theme.colors.accentWarm,
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  chipActive: {
    borderColor: theme.colors.accent,
    backgroundColor: 'rgba(122, 168, 255, 0.1)',
  },
  chipText: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
  },
  chipTextActive: {
    color: theme.colors.text,
  },
});