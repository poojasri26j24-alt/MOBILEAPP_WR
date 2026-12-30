import { Platform, TextStyle } from 'react-native';

export const QuizoraColors = {
  light: {
    background: '#FAF8F5',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceMuted: '#F2EFE9',
    text: '#141724',
    textSecondary: '#5A6072',
    textMuted: '#8D93A5',
    primary: '#3730A3',
    primaryLight: '#EEF2FF',
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    terracotta: '#C2410C',
    terracottaSoft: '#FFEDD5',
    emerald: '#059669',
    emeraldSoft: '#D1FAE5',
    crimson: '#DC2626',
    crimsonSoft: '#FEE2E2',
    border: '#EAE5DC',
    tabBar: '#FFFFFF',
    tabInactive: '#8D93A5',
  },
  dark: {
    background: '#0E111A',
    surface: '#171B26',
    surfaceElevated: '#1E2331',
    surfaceMuted: '#242A3B',
    text: '#F5F7FA',
    textSecondary: '#A9B1C2',
    textMuted: '#737B8F',
    primary: '#818CF8',
    primaryLight: '#23284D',
    accent: '#F59E0B',
    accentSoft: '#352915',
    terracotta: '#FB923C',
    terracottaSoft: '#3B2216',
    emerald: '#34D399',
    emeraldSoft: '#133529',
    crimson: '#F87171',
    crimsonSoft: '#3A191E',
    border: '#262C3D',
    tabBar: '#131620',
    tabInactive: '#737B8F',
  },
} as const;

export type QuizoraPalette = typeof QuizoraColors.light | typeof QuizoraColors.dark;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const Radii = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 999,
} as const;

export const Typography: Record<string, TextStyle> = {
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  h1: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
    lineHeight: 32,
  },
  h2: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.2,
    lineHeight: 26,
  },
  h3: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  caption: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
  button: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
};

export const QuizoraFonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif-medium',
    mono: 'monospace',
  },
});
