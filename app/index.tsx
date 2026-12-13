import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExperimentCard } from '@/components/ExperimentCard';
import { getExperimentCatalog } from '@/core/experimentCatalog';
import { theme } from '@/theme';

export default function GalleryScreen() {
  const insets = useSafeAreaInsets();
  const experiments = getExperimentCatalog();

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + theme.spacing.lg, paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>Visual Lab</Text>
        <Text style={styles.hero}>Laboratorio visual</Text>
        <Text style={styles.subtitle}>
          Investigación gráfica con Skia y Reanimated — fase A: validación de cimientos.
        </Text>
        <Text style={styles.counter}>
          {experiments.length} experimento{experiments.length === 1 ? '' : 's'}
        </Text>
        {experiments.map((experiment) => (
          <ExperimentCard key={experiment.id} experiment={experiment} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: theme.spacing.lg,
  },
  kicker: {
    ...theme.typography.micro,
    color: theme.colors.accentWarm,
    marginBottom: theme.spacing.sm,
  },
  hero: {
    ...theme.typography.hero,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.subtitle,
    color: theme.colors.textMuted,
    maxWidth: 320,
    marginBottom: theme.spacing.lg,
  },
  counter: {
    ...theme.typography.micro,
    color: theme.colors.metrics,
    marginBottom: theme.spacing.md,
  },
});