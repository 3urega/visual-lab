import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExperimentInspector } from '@/components/ExperimentInspector';
import { PerformanceHud } from '@/components/PerformanceHud';
import type { VisualExperiment } from '@/core/Experiment';
import { getExperimentMetaById } from '@/core/experimentCatalog';
import { loadExperiment } from '@/core/loadExperiment';
import type { BuiltinPreset } from '@/core/presets';
import { useCanvasKitReady } from '@/core/skia/canvasKitReady';
import { useFrameMetrics } from '@/hooks/useFrameMetrics';
import { theme } from '@/theme';

function navigateToGallery() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export default function ExperimentDetailScreen() {
  const canvasKitReady = useCanvasKitReady();
  const { id } = useLocalSearchParams<{ id: string }>();
  const experimentId = typeof id === 'string' ? id : '';
  const meta = getExperimentMetaById(experimentId);
  const insets = useSafeAreaInsets();
  const [experiment, setExperiment] = useState<VisualExperiment<Record<string, unknown>> | null>(
    null,
  );
  const [parameters, setParameters] = useState<Record<string, unknown> | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [layout, setLayout] = useState({ width: 0, height: 0 });

  useEffect(() => {
    let cancelled = false;
    setExperiment(null);
    setParameters(null);
    setActivePresetId(null);
    if (!experimentId) {
      return;
    }
    loadExperiment(experimentId).then((loaded) => {
      if (!cancelled && loaded) {
        setExperiment(loaded);
        setParameters({ ...loaded.defaultParameters });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [experimentId]);

  const metrics = useFrameMetrics(
    Boolean(experiment && parameters && layout.width > 0 && layout.height > 0),
  );

  const handlePresetSelect = useCallback((preset: BuiltinPreset<Record<string, unknown>>) => {
    setParameters({ ...preset.parameters });
    setActivePresetId(preset.id);
  }, []);

  const handleReset = useCallback(() => {
    if (experiment) {
      setParameters({ ...experiment.defaultParameters });
      setActivePresetId(null);
    }
  }, [experiment]);

  if (!meta) {
    return (
      <View style={[styles.root, styles.centered, { paddingTop: insets.top }]}>
        <Text style={styles.errorTitle}>Experimento no encontrado</Text>
        <Pressable onPress={navigateToGallery} style={styles.backButton}>
          <Text style={styles.backText}>Volver a la galería</Text>
        </Pressable>
      </View>
    );
  }

  const { Component, name } = experiment ?? {};
  const geometrySource = parameters?.geometrySource;
  const chakraNonSkiaPreview =
    experimentId === 'chakra-yantras' &&
    (geometrySource === 'svg-variant' ||
      geometrySource === 'svg-compare' ||
      geometrySource === 'art-compare' ||
      geometrySource === 'art-concept');
  const skiaSurfaceReady = Platform.OS !== 'web' || canvasKitReady || chakraNonSkiaPreview;
  const isReady = Boolean(
    experiment &&
      Component &&
      parameters &&
      layout.width > 0 &&
      layout.height > 0 &&
      skiaSurfaceReady,
  );

  return (
    <View style={styles.root}>
      <View
        style={StyleSheet.absoluteFill}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setLayout({ width, height });
        }}
      >
        {isReady && Component && parameters ? (
          <Component
            parameters={parameters}
            width={layout.width}
            height={layout.height}
            onParametersChange={(patch) => {
              setParameters((prev) => (prev ? { ...prev, ...patch } : prev));
              setActivePresetId(null);
            }}
          />
        ) : (
          <View style={styles.loading}>
            <ActivityIndicator color={theme.colors.accent} size="large" />
          </View>
        )}
      </View>

      <Pressable
        onPress={navigateToGallery}
        style={[styles.backChip, { top: insets.top + theme.spacing.sm }]}
        accessibilityRole="button"
        accessibilityLabel="Volver a la galería"
      >
        <Text style={styles.backText}>← Galería</Text>
      </Pressable>

      <View style={[styles.titleChip, { top: insets.top + theme.spacing.sm }]}>
        <Text style={styles.titleText}>{name ?? meta.name}</Text>
      </View>

      <PerformanceHud
        metrics={metrics}
        style={{ top: insets.top + theme.spacing.sm, right: theme.spacing.md }}
      />

      {experiment && parameters ? (
        <ExperimentInspector
          experiment={experiment}
          parameters={parameters}
          activePresetId={activePresetId}
          onParametersChange={(next) => {
            setParameters(next);
            setActivePresetId(null);
          }}
          onPresetSelect={handlePresetSelect}
          onReset={handleReset}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  backChip: {
    position: 'absolute',
    left: theme.spacing.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(6, 8, 15, 0.65)',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  titleChip: {
    position: 'absolute',
    alignSelf: 'center',
    left: 96,
    right: 188,
  },
  titleText: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  backButton: {
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surfaceElevated,
  },
  backText: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    fontSize: 14,
  },
  errorTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
});