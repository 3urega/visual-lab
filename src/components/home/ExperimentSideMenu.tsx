import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  getExperimentCatalog,
  type ExperimentMeta,
} from '@/core/experimentCatalog';
import {
  groupExperimentsByFamily,
  type ExperimentFamilyGroup,
} from '@/core/groupExperimentsByFamily';
import { PORTABILITY_LABELS } from '@/core/portability';
import { theme } from '@/theme';

type Props = {
  style?: ViewStyle;
  onNavigate?: () => void;
};

function MenuItem({
  experiment,
  onNavigate,
}: {
  experiment: ExperimentMeta;
  onNavigate?: () => void;
}) {
  return (
    <Link href={`/experiment/${experiment.id}`} asChild>
      <Pressable
        style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
        onPress={onNavigate}
      >
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle} numberOfLines={1}>
            {experiment.name}
          </Text>
          <Text style={styles.itemPortability}>{PORTABILITY_LABELS[experiment.portability]}</Text>
        </View>
        <Text style={styles.itemDescription} numberOfLines={2}>
          {experiment.description}
        </Text>
      </Pressable>
    </Link>
  );
}

function FamilySection({
  group,
  onNavigate,
}: {
  group: ExperimentFamilyGroup;
  onNavigate?: () => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{group.label}</Text>
      {group.experiments.map((experiment) => (
        <MenuItem key={experiment.id} experiment={experiment} onNavigate={onNavigate} />
      ))}
    </View>
  );
}

export function ExperimentSideMenu({ style, onNavigate }: Props) {
  const insets = useSafeAreaInsets();
  const groups = groupExperimentsByFamily(getExperimentCatalog());
  const total = getExperimentCatalog().length;

  return (
    <View style={[styles.panel, { paddingTop: insets.top + theme.spacing.md }, style]}>
      <View style={styles.brand}>
        <Text style={styles.kicker}>Visual Lab</Text>
        <Text style={styles.brandTitle}>Observatorio</Text>
        <Text style={styles.brandMeta}>
          {total} experimento{total === 1 ? '' : 's'}
        </Text>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          paddingBottom: insets.bottom + theme.spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {groups.map((group) => (
          <FamilySection key={group.family} group={group} onNavigate={onNavigate} />
        ))}
      </ScrollView>
    </View>
  );
}

const MENU_WIDTH = 280;

export const experimentSideMenuWidth = MENU_WIDTH;

const styles = StyleSheet.create({
  panel: {
    width: MENU_WIDTH,
    flex: 1,
    backgroundColor: 'rgba(13, 18, 32, 0.88)',
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },
  brand: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginBottom: theme.spacing.sm,
  },
  kicker: {
    ...theme.typography.micro,
    color: theme.colors.accentWarm,
    marginBottom: 4,
  },
  brandTitle: {
    ...theme.typography.cardTitle,
    fontSize: 22,
    color: theme.colors.text,
    marginBottom: 4,
  },
  brandMeta: {
    ...theme.typography.micro,
    color: theme.colors.metrics,
  },
  scroll: {
    flex: 1,
  },
  section: {
    paddingHorizontal: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.micro,
    color: theme.colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
  },
  item: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    marginBottom: 4,
  },
  itemPressed: {
    backgroundColor: 'rgba(122, 168, 255, 0.08)',
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 2,
  },
  itemTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  itemPortability: {
    ...theme.typography.micro,
    fontSize: 9,
    color: theme.colors.textMuted,
  },
  itemDescription: {
    ...theme.typography.subtitle,
    fontSize: 12,
    lineHeight: 17,
    color: theme.colors.textMuted,
  },
});