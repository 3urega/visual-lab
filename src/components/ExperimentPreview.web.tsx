import { StyleSheet, View } from 'react-native';

import { theme } from '@/theme';

const PREVIEW_HEIGHT = 160;

type Props = {
  experimentId: string;
};

export function ExperimentPreview({ experimentId: _experimentId }: Props) {
  return (
    <View style={styles.frame}>
      <View style={styles.glow} />
      <View style={styles.orb} />
      <View style={styles.vignette} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: PREVIEW_HEIGHT,
    width: '100%',
    backgroundColor: '#0d1220',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(122, 168, 255, 0.15)',
  },
  orb: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.accent,
    opacity: 0.5,
  },
  vignette: {
    ...StyleSheet.absoluteFill,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
});