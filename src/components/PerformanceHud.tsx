import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import type { FrameMetrics } from '@/hooks/frameMetricsUtils';
import { useFrameMetrics } from '@/hooks/useFrameMetrics';
import { useUiFrameMetrics } from '@/hooks/useUiFrameMetrics';
import { theme } from '@/theme';

type Props = {
  active: boolean;
  style?: ViewStyle;
};

function MetricsBlock({
  title,
  metrics,
  slowLabel,
}: {
  title: string;
  metrics: FrameMetrics;
  slowLabel: string;
}) {
  return (
    <>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.label}>Interval avg</Text>
      <Text style={styles.value}>{metrics.avgMs > 0 ? `${metrics.avgMs} ms` : '—'}</Text>
      <Text style={styles.label}>Interval p95</Text>
      <Text style={styles.value}>{metrics.p95Ms > 0 ? `${metrics.p95Ms} ms` : '—'}</Text>
      <Text style={styles.label}>Derived FPS</Text>
      <Text style={styles.value}>{metrics.derivedFps > 0 ? `${metrics.derivedFps}` : '—'}</Text>
      <Text style={styles.label}>{slowLabel}</Text>
      <Text style={styles.value}>
        {metrics.sampleCount > 0 ? `${metrics.slowFrames} (${metrics.overThresholdPct}%)` : '—'}
      </Text>
    </>
  );
}

export function PerformanceHud({ active, style }: Props) {
  const jsMetrics = useFrameMetrics(active);
  const uiMetrics = useUiFrameMetrics(active);

  return (
    <View style={[styles.root, style]} pointerEvents="none">
      <MetricsBlock title="JS loop" metrics={jsMetrics} slowLabel="Slow (&gt;20 ms)" />
      <MetricsBlock title="UI thread" metrics={uiMetrics} slowLabel="Slow (&gt;32 ms)" />
      <Text style={styles.hint}>No es FPS de render Skia / GPU</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    maxWidth: 184,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    backgroundColor: 'rgba(6, 8, 15, 0.72)',
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    ...theme.typography.micro,
    color: theme.colors.accent,
    marginTop: 6,
    marginBottom: 2,
    fontWeight: '600',
  },
  label: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  value: {
    ...theme.typography.micro,
    color: theme.colors.metrics,
    marginBottom: 0,
  },
  hint: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
    marginTop: 8,
    opacity: 0.85,
  },
});