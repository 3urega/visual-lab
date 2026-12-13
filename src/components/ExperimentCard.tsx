import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ExperimentMeta } from '@/core/experimentCatalog';
import { PORTABILITY_LABELS } from '@/core/portability';
import { theme } from '@/theme';

import { ExperimentPreview } from './ExperimentPreview';

type Props = {
  experiment: ExperimentMeta;
};

export function ExperimentCard({ experiment }: Props) {
  return (
    <Link href={`/experiment/${experiment.id}`} asChild>
      <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
        <ExperimentPreview experimentId={experiment.id} />
        <View style={styles.body}>
          <View style={styles.metaRow}>
            <Text style={styles.family}>{experiment.family}</Text>
            <Text style={styles.portability}>
              {PORTABILITY_LABELS[experiment.portability]}
            </Text>
          </View>
          <Text style={styles.title}>{experiment.name}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {experiment.description}
          </Text>
          <View style={styles.tags}>
            {experiment.tags.map((tag) => (
              <Text key={tag} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.995 }],
  },
  body: {
    padding: theme.spacing.md,
    gap: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  family: {
    ...theme.typography.micro,
    color: theme.colors.accentWarm,
    textTransform: 'lowercase',
    flex: 1,
  },
  portability: {
    ...theme.typography.micro,
    color: theme.colors.metrics,
    fontSize: 10,
  },
  title: {
    ...theme.typography.cardTitle,
    color: theme.colors.text,
  },
  description: {
    ...theme.typography.subtitle,
    color: theme.colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  tag: {
    ...theme.typography.micro,
    color: theme.colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(122, 168, 255, 0.1)',
  },
});