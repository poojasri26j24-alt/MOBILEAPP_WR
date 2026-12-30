import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemePalette } from '@/hooks/use-theme-palette';

interface QuizOptionButtonProps {
  label: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean;
  hasAnswered: boolean;
  onPress: (index: number) => void;
}

export function QuizOptionButton({
  label,
  index,
  isSelected,
  isCorrect,
  hasAnswered,
  onPress,
}: QuizOptionButtonProps) {
  const { palette } = useThemePalette();

  let bgColor: string = palette.surface;
  let borderColor: string = palette.border;
  let textColor: string = palette.text;

  if (hasAnswered) {
    if (isCorrect) {
      bgColor = palette.emeraldSoft;
      borderColor = palette.emerald;
      textColor = palette.emerald;
    } else if (isSelected) {
      bgColor = palette.crimsonSoft;
      borderColor = palette.crimson;
      textColor = palette.crimson;
    }
  }

  return (
    <Pressable
      onPress={() => onPress(index)}
      disabled={hasAnswered}
      style={({ pressed }) => [
        styles.optionCard,
        { backgroundColor: bgColor, borderColor },
        pressed && !hasAnswered && { opacity: 0.85 },
      ]}>
      <View style={[styles.optionLetter, { backgroundColor: palette.surfaceMuted }]}>
        <Text style={[styles.optionLetterText, { color: palette.text }]}>
          {String.fromCharCode(65 + index)}
        </Text>
      </View>
      <Text style={[styles.optionText, { color: textColor }]}>{label}</Text>
      {hasAnswered && isCorrect && (
        <Ionicons name="checkmark-circle" size={22} color={palette.emerald} />
      )}
      {hasAnswered && isSelected && !isCorrect && (
        <Ionicons name="close-circle" size={22} color={palette.crimson} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: 13,
    fontWeight: '800',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 21,
  },
});
