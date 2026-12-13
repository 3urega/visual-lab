import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import type { FrameMetrics } from '@/hooks/useFrameMetrics';
import { theme } from '@/theme';

type Props = {
  metrics: FrameMetrics;
  style?: ViewStyle;
};

export function PerformanceHud({ metrics, style }: Props) {
  return (
    <View style={[styles.root, style]} pointerEvents="none">
      <Text style={styles.label}>Frame interval (JS) avg</Text>
      <Text style={styles.value}>{metrics.avgMs > 0 ? `${metrics.avgMs} ms` : '—'}</Text>
      <Text style={styles.label}>Frame interval p95</Text>
      <Text style={styles.value}>{metrics.p95Ms > 0 ? `${metrics.p95Ms} ms` : '—'}</Text>
      <Text style={styles.label}>Derived FPS (JS loop)</Text>
      <Text style={styles.value}>
        {metrics.derivedFps > 0 ? `${metrics.derivedFps}` : '—'}
      </Text>
      <Text style={styles.label}>Slow frames (&gt;20 ms)</Text>
      <Text style={styles.value}>{metrics.slowFrames}</Text>
      <Text style={styles.hint}>No es FPS de render Skia</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    maxWidth: 168,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    backgroundColor: 'rgba(6, 8, 15, 0.72)',
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
    marginTop: 4,
  },
  value: {
    ...theme.typography.micro,
    color: theme.colors.metrics,
    marginBottom: 2,
  },
  hint: {
    ...theme.typography.micro,
    color: theme.colors.textMuted,
    marginTop: 6,
    opacity: 0.85,
  },
});