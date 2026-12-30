import { Platform } from 'react-native';

export const QuizoraColors = {
  light: {
    background: '#FBF7F0',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFDF9',
    surfaceMuted: '#F3ECE1',
    text: '#1A1625',
    textSecondary: '#5C556B',
    textMuted: '#8B839B',
    primary: '#312E81',
    primaryLight: '#E0E7FF',
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    terracotta: '#C2410C',
    terracottaSoft: '#FFEDD5',
    emerald: '#059669',
    emeraldSoft: '#D1FAE5',
    crimson: '#DC2626',
    crimsonSoft: '#FEE2E2',
    border: '#E8DFD1',
    tabBar: '#FFFFFF',
    tabInactive: '#8B839B',
  },
  dark: {
    background: '#0F1021',
    surface: '#191B33',
    surfaceElevated: '#222545',
    surfaceMuted: '#26294A',
    text: '#F8F7FC',
    textSecondary: '#B8B5C9',
    textMuted: '#7E7B94',
    primary: '#818CF8',
    primaryLight: '#272B59',
    accent: '#F59E0B',
    accentSoft: '#3B2D14',
    terracotta: '#FB923C',
    terracottaSoft: '#3D2214',
    emerald: '#34D399',
    emeraldSoft: '#12382B',
    crimson: '#F87171',
    crimsonSoft: '#3F181D',
    border: '#2B2F54',
    tabBar: '#14162B',
    tabInactive: '#7E7B94',
  },
} as const;

export type QuizoraPalette = typeof QuizoraColors.light | typeof QuizoraColors.dark;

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
