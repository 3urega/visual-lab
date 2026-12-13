import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { VisualExperiment } from '@/core/Experiment';
import type { BuiltinPreset } from '@/core/presets';
import { theme } from '@/theme';

import { ParameterPanel } from './ParameterPanel';
import { PresetPicker } from './PresetPicker';

type Props = {
  experiment: VisualExperiment<Record<string, unknown>>;
  parameters: Record<string, unknown>;
  activePresetId: string | null;
  onParametersChange: (next: Record<string, unknown>) => void;
  onPresetSelect: (preset: BuiltinPreset<Record<string, unknown>>) => void;
  onReset: () => void;
};

export function ExperimentInspector({
  experiment,
  parameters,
  activePresetId,
  onParametersChange,
  onPresetSelect,
  onReset,
}: Props) {
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState(280);

  const onContentLayout = (event: LayoutChangeEvent) => {
    const height = event.nativeEvent.layout.height;
    if (height > 0) {
      setContentHeight(Math.min(height + insets.bottom + 24, 420));
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom + theme.spacing.sm,
          maxHeight: expanded ? contentHeight + 52 : 52,
        },
      ]}
      pointerEvents="box-none"
    >
      <Pressable
        onPress={() => setExpanded((value) => !value)}
        style={styles.handle}
        accessibilityRole="button"
        accessibilityLabel={expanded ? 'Ocultar inspector' : 'Mostrar inspector'}
      >
        <View style={styles.handleBar} />
        <Text style={styles.handleText}>{expanded ? 'Ocultar controles' : 'Parámetros y presets'}</Text>
      </Pressable>

      {expanded ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View onLayout={onContentLayout}>
            <View style={styles.actions}>
              <Pressable onPress={onReset} style={styles.resetButton}>
                <Text style={styles.resetText}>Reset</Text>
              </Pressable>
            </View>
            <PresetPicker
              presets={experiment.builtinPresets}
              activePresetId={activePresetId}
              onSelect={onPresetSelect}
            />
            <ParameterPanel
              definitions={
                experiment.resolveParameterDefinitions
                  ? experiment.resolveParameterDefinitions(parameters as never)
                  : experiment.parameterDefinitions
              }
              parameters={parameters}
              onChange={(key, value) => onParametersChange({ ...parameters, [key]: value })}
            />
          </View>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(8, 10, 18, 0.88)',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    borderTopLeftRadius: theme.radius.lg,
    borderTopRightRadius: theme.radius.lg,
    overflow: 'hidden',
  },
  handle: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: theme.spacing.md,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.border,
    marginBottom: 6,
  },
  handleText: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
  },
  scroll: {
    maxHeight: 360,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    gap: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  resetButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  resetText: {
    ...theme.typography.micro,
    color: theme.colors.text,
  },
});