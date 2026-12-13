import { WithSkiaWeb } from '@shopify/react-native-skia/lib/module/web';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

const skiaWebOpts = {
  locateFile: (file: string) => `/${file}`,
};

export default function RootLayout() {
  return (
    <WithSkiaWeb
      getComponent={() => import('@/navigation/RootNavigator')}
      opts={skiaWebOpts}
      fallback={
        <View style={styles.fallback}>
          <ActivityIndicator color={theme.colors.accent} />
          <Text style={styles.text}>Cargando motor gráfico…</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: theme.colors.background,
  },
  text: {
    color: theme.colors.textMuted,
    fontSize: 14,
  },
});