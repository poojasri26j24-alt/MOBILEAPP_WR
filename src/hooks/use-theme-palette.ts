import { useColorScheme } from 'react-native';

import { QuizoraColors, QuizoraPalette } from '@/constants/quizora-theme';

export function useThemePalette(): { palette: QuizoraPalette; isDark: boolean } {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  return {
    palette: isDark ? QuizoraColors.dark : QuizoraColors.light,
    isDark,
  };
}
