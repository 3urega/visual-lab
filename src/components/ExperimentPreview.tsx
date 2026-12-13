import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import type { VisualExperiment } from '@/core/Experiment';
import { loadExperiment } from '@/core/loadExperiment';
import { theme } from '@/theme';

const PREVIEW_HEIGHT = 160;

type Props = {
  experimentId: string;
};

export function ExperimentPreview({ experimentId }: Props) {
  const [width, setWidth] = useState(0);
  const [experiment, setExperiment] = useState<VisualExperiment<Record<string, unknown>> | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    loadExperiment(experimentId).then((loaded) => {
      if (!cancelled) {
        setExperiment(loaded ?? null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [experimentId]);

  const Component = experiment?.Component;
  const parameters = experiment?.defaultParameters;

  return (
    <View
      style={styles.frame}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 && Component && parameters ? (
        <Component parameters={parameters} width={width} height={PREVIEW_HEIGHT} />
      ) : (
        <View style={styles.loading}>
          <ActivityIndicator color={theme.colors.accent} />
        </View>
      )}
      <View style={styles.vignette} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: PREVIEW_HEIGHT,
    width: '100%',
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vignette: {
    ...StyleSheet.absoluteFill,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
});