import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { QualityTier, SequenceEndReason } from '../types';
import { theme } from '@/theme';

type Props = {
  chakraLabel: string;
  running: boolean;
  paused: boolean;
  reduced: boolean;
  qualityTier: Exclude<QualityTier, 'auto'>;
  endReason: SequenceEndReason | null;
  onRestart: () => void;
  onFinish: () => void;
};

const REASON_LABEL: Record<SequenceEndReason, string> = {
  finished: 'Completada',
  skipped: 'Omitida',
  'reduced-motion': 'Movimiento reducido',
  fallback: 'Fallback estático',
};

export function DemoOverlay({
  chakraLabel,
  running,
  paused,
  reduced,
  qualityTier,
  endReason,
  onRestart,
  onFinish,
}: Props) {
  const activityLabel = reduced
    ? 'reduced'
    : paused
      ? 'pausado'
      : running
        ? 'en marcha'
        : 'inactivo';

  return (
    <View style={styles.root} pointerEvents="box-none">
      <View style={styles.panel} pointerEvents="auto">
        <Text style={styles.title}>CMS-B1 · runtime</Text>
        <Text style={styles.meta}>
          {chakraLabel} · {qualityTier} · {activityLabel}
        </Text>
        {endReason ? (
          <Text style={styles.reason}>Secuencia: {REASON_LABEL[endReason]}</Text>
        ) : (
          <Text style={styles.reason}>Secuencia en curso…</Text>
        )}
        <View style={styles.row}>
          <Pressable style={styles.button} onPress={onRestart}>
            <Text style={styles.buttonText}>Reiniciar</Text>
          </Pressable>
          <Pressable style={styles.buttonSecondary} onPress={onFinish}>
            <Text style={styles.buttonText}>Omitir</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-end',
    padding: theme.spacing.md,
  },
  panel: {
    alignSelf: 'flex-start',
    maxWidth: 280,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    backgroundColor: 'rgba(6, 8, 15, 0.78)',
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  title: {
    color: '#e8ecf4',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  meta: {
    color: 'rgba(232, 236, 244, 0.72)',
    fontSize: 11,
    marginBottom: 6,
  },
  reason: {
    color: 'rgba(232, 236, 244, 0.9)',
    fontSize: 11,
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  button: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(240, 200, 120, 0.22)',
  },
  buttonSecondary: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  buttonText: {
    color: '#f0f4ff',
    fontSize: 12,
    fontWeight: '500',
  },
});