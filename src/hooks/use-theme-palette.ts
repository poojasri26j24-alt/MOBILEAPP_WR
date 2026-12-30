import { useColorScheme } from 'react-native';

import { QuizoraColors, QuizoraPalette } from '@/constants/quizora-theme';
import { useThemePreference } from '@/stores';

export function useThemePalette(): { palette: QuizoraPalette; isDark: boolean } {
  const systemScheme = useColorScheme();
  const preference = useThemePreference();

  const isDark =
    preference === 'system' ? systemScheme === 'dark' : preference === 'dark';

  return {
    palette: isDark ? QuizoraColors.dark : QuizoraColors.light,
    isDark,
  };
}
