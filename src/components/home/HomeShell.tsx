import { useCallback, useState } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/theme';

import { ExperimentSideMenu, experimentSideMenuWidth } from './ExperimentSideMenu';
import { LabHeroBackdrop } from './LabHeroBackdrop';

const SIDEBAR_BREAKPOINT = 720;
const DRAWER_SPRING = { damping: 22, stiffness: 220 };

export function HomeShell() {
  const { width: windowWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = windowWidth >= SIDEBAR_BREAKPOINT;

  const [layout, setLayout] = useState({ width: 0, height: 0 });
  const drawerProgressSv = useSharedValue(0);
  const focalXSv = useSharedValue(0.5);
  const focalYSv = useSharedValue(0.42);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setLayout({ width, height });
  }, []);

  const openDrawer = useCallback(() => {
    drawerProgressSv.value = withSpring(1, DRAWER_SPRING);
  }, [drawerProgressSv]);

  const closeDrawer = useCallback(() => {
    drawerProgressSv.value = withSpring(0, DRAWER_SPRING);
  }, [drawerProgressSv]);

  const tapGesture = Gesture.Tap().onEnd((event) => {
    if (layout.width <= 0 || layout.height <= 0) {
      return;
    }
    const nx = event.x / layout.width;
    const ny = event.y / layout.height;
    focalXSv.value = withTiming(Math.min(0.92, Math.max(0.08, nx)), { duration: 480 });
    focalYSv.value = withTiming(Math.min(0.92, Math.max(0.08, ny)), { duration: 480 });
  });

  const drawerStyle = useAnimatedStyle(() => {
    const offset = interpolate(
      drawerProgressSv.value,
      [0, 1],
      [-experimentSideMenuWidth, 0],
    );
    return {
      transform: [{ translateX: offset }],
    };
  });

  const scrimStyle = useAnimatedStyle(() => ({
    opacity: drawerProgressSv.value * 0.55,
    pointerEvents: drawerProgressSv.value > 0.01 ? ('auto' as const) : ('none' as const),
  }));

  const menuContent = <ExperimentSideMenu onNavigate={isWide ? undefined : closeDrawer} />;

  return (
    <View style={styles.root} onLayout={onLayout}>
      {layout.width > 0 && layout.height > 0 ? (
        <LabHeroBackdrop
          width={layout.width}
          height={layout.height}
          focalXSv={focalXSv}
          focalYSv={focalYSv}
        />
      ) : null}

      <View style={styles.row}>
        {isWide ? menuContent : null}

        <GestureDetector gesture={tapGesture}>
          <View style={styles.hero}>
            {!isWide ? (
              <Pressable
                style={[styles.menuButton, { top: insets.top + theme.spacing.sm }]}
                onPress={openDrawer}
                accessibilityRole="button"
                accessibilityLabel="Abrir menú de experimentos"
              >
                <View style={styles.menuBar} />
                <View style={[styles.menuBar, styles.menuBarMid]} />
                <View style={styles.menuBar} />
              </Pressable>
            ) : null}

            <View style={[styles.heroCopy, { paddingTop: insets.top + (isWide ? 48 : 56) }]}>
              <Text style={styles.kicker}>Preproducción visual</Text>
              <Text style={styles.heroTitle}>Laboratorio{'\n'}de conciencia</Text>
              <Text style={styles.heroSubtitle}>
                Skia, Reanimated y shaders listos para Camino. Elige un experimento en el menú.
              </Text>
            </View>
          </View>
        </GestureDetector>
      </View>

      {!isWide ? (
        <>
          <Animated.View style={[styles.scrim, scrimStyle]}>
            <Pressable style={StyleSheet.absoluteFill} onPress={closeDrawer} />
          </Animated.View>
          <Animated.View style={[styles.drawer, drawerStyle]}>{menuContent}</Animated.View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  hero: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  heroCopy: {
    paddingHorizontal: theme.spacing.lg,
    maxWidth: 420,
  },
  kicker: {
    ...theme.typography.micro,
    color: theme.colors.accentWarm,
    marginBottom: theme.spacing.sm,
  },
  heroTitle: {
    ...theme.typography.hero,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  heroSubtitle: {
    ...theme.typography.subtitle,
    color: theme.colors.textMuted,
    lineHeight: 22,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  menuButton: {
    position: 'absolute',
    left: theme.spacing.md,
    zIndex: 2,
    width: 44,
    height: 44,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(13, 18, 32, 0.75)',
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  menuBar: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.colors.text,
  },
  menuBarMid: {
    width: 14,
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#000',
    zIndex: 10,
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 11,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
});