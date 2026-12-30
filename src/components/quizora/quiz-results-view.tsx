import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemePalette } from '@/hooks/use-theme-palette';
import { CulturalTopic } from '@/types';

interface QuizResultsViewProps {
  topic: CulturalTopic;
  score: number;
  totalQuestions: number;
  accuracy: number;
  earnedXp: number;
  onRestart: () => void;
  onExit: () => void;
}

export function QuizResultsView({
  topic,
  score,
  totalQuestions,
  accuracy,
  earnedXp,
  onRestart,
  onExit,
}: QuizResultsViewProps) {
  const { palette } = useThemePalette();

  return (
    <View style={styles.resultContainer}>
      <LinearGradient
        colors={topic.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.resultBadge}>
        <Ionicons name="trophy" size={44} color="#FFFFFF" />
      </LinearGradient>

      <Text style={[styles.resultEyebrow, { color: palette.accent }]}>QUIZ COMPLETE</Text>
      <Text style={[styles.resultTitle, { color: palette.text }]}>{topic.title}</Text>
      <Text style={[styles.resultSubtitle, { color: palette.textSecondary }]}>
        You answered {score} out of {totalQuestions} cultural questions correctly.
      </Text>

      <View style={styles.resultStatsRow}>
        <View style={[styles.resultStatBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.resultStatValue, { color: palette.primary }]}>{accuracy}%</Text>
          <Text style={[styles.resultStatLabel, { color: palette.textSecondary }]}>Accuracy</Text>
        </View>
        <View style={[styles.resultStatBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.resultStatValue, { color: palette.accent }]}>+{earnedXp} XP</Text>
          <Text style={[styles.resultStatLabel, { color: palette.textSecondary }]}>Earned</Text>
        </View>
      </View>

      <View style={styles.resultActions}>
        <Pressable
          onPress={onRestart}
          style={[styles.primaryBtn, { backgroundColor: palette.primary }]}>
          <Ionicons name="refresh" size={18} color="#FFFFFF" />
          <Text style={styles.primaryBtnText}>Play Again</Text>
        </Pressable>
        <Pressable
          onPress={onExit}
          style={[styles.secondaryBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.secondaryBtnText, { color: palette.text }]}>Back to QUIZORA</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  resultContainer: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  resultBadge: {
    width: 88,
    height: 88,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  resultEyebrow: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  resultTitle: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  resultSubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  resultStatsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginVertical: 10,
  },
  resultStatBox: {
    flex: 1,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 4,
  },
  resultStatValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  resultStatLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  resultActions: {
    width: '100%',
    gap: 12,
    marginTop: 8,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 16,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 1,
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
