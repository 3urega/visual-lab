import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { lazy, Suspense } from 'react';

import { bootstrapSkiaWeb } from '@/core/skia/webBootstrap';
import { theme } from '@/theme';

const skiaWebOpts = {
  locateFile: (file: string) => `/${file}`,
};

const RootNavigator = lazy(async () => {
  await bootstrapSkiaWeb(skiaWebOpts);
  return import('@/navigation/RootNavigator');
});

export default function RootLayout() {
  return (
    <Suspense
      fallback={
        <View style={styles.fallback}>
          <ActivityIndicator color={theme.colors.accent} />
          <Text style={styles.text}>Cargando motor gráfico…</Text>
        </View>
      }
    >
      <RootNavigator />
    </Suspense>
  );
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 24,
  },
  text: {
    color: theme.colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
  },
});