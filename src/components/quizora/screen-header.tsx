import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';

interface ScreenHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function ScreenHeader({ eyebrow, title, subtitle, rightSlot }: ScreenHeaderProps) {
  const { palette } = useThemePalette();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text style={[Typography.eyebrow, { color: palette.accent }]}>{eyebrow}</Text>
          <Text style={[Typography.h1, { color: palette.text, marginTop: Spacing.xs }]}>{title}</Text>
        </View>
        {rightSlot}
      </View>
      {subtitle ? (
        <Text style={[Typography.body, { color: palette.textSecondary, marginTop: Spacing.xs }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
});
