import { Platform } from 'react-native';

export const typography = {
  hero: {
    fontSize: 32,
    fontWeight: '300' as const,
    letterSpacing: -0.5,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-light', default: 'System' }),
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '400' as const,
    letterSpacing: 0.3,
    lineHeight: 22,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '500' as const,
    letterSpacing: -0.2,
  },
  micro: {
    fontSize: 11,
    fontWeight: '500' as const,
    letterSpacing: 0.2,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }),
  },
};