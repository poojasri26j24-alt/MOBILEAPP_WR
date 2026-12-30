import { Ionicons } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { QuizOptionButton, QuizResultsView } from '@/components/quizora';
import { useQuizSession } from '@/hooks/use-quiz-session';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function QuizPlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { palette } = useThemePalette();

  const {
    topic,
    questions,
    currentIndex,
    currentQuestion,
    selectedOption,
    hasAnswered,
    score,
    completed,
    progressRatio,
    accuracy,
    earnedXp,
    selectOption,
    advance,
    restart,
  } = useQuizSession(id);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/quiz' as Href);
    }
  };

  if (completed || !currentQuestion) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]}>
        <QuizResultsView
          topic={topic}
          score={score}
          totalQuestions={questions.length}
          accuracy={accuracy}
          earnedXp={earnedXp}
          onRestart={restart}
          onExit={handleBack}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <Pressable
          onPress={handleBack}
          style={[styles.closeBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="close" size={20} color={palette.text} />
        </Pressable>
        <View style={styles.progressWrapper}>
          <View style={[styles.progressTrack, { backgroundColor: palette.surfaceMuted }]}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(progressRatio * 100, 10)}%`, backgroundColor: palette.accent },
              ]}
            />
          </View>
        </View>
        <Text style={[styles.counterText, { color: palette.textSecondary }]}>
          {currentIndex + 1}/{questions.length}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.tagsRow}>
          <View style={[styles.tagPill, { backgroundColor: palette.primaryLight }]}>
            <Text style={[styles.tagText, { color: palette.primary }]}>{topic.title}</Text>
          </View>
          <View style={[styles.tagPill, { backgroundColor: palette.accentSoft }]}>
            <Ionicons name="location-outline" size={13} color={palette.accent} />
            <Text style={[styles.tagText, { color: palette.accent }]}>{currentQuestion.region}</Text>
          </View>
        </View>

        <Text style={[styles.questionText, { color: palette.text }]}>{currentQuestion.question}</Text>

        <View style={styles.optionsList}>
          {currentQuestion.options.map((option, idx) => (
            <QuizOptionButton
              key={option}
              label={option}
              index={idx}
              isSelected={selectedOption === idx}
              isCorrect={idx === currentQuestion.correctIndex}
              hasAnswered={hasAnswered}
              onPress={selectOption}
            />
          ))}
        </View>

        {hasAnswered && (
          <View style={[styles.insightCard, { backgroundColor: palette.surfaceElevated, borderColor: palette.border }]}>
            <View style={styles.insightHeader}>
              <Ionicons name="sparkles" size={16} color={palette.accent} />
              <Text style={[styles.insightTitle, { color: palette.accent }]}>CULTURAL INSIGHT</Text>
            </View>
            <Text style={[styles.insightBody, { color: palette.text }]}>
              {currentQuestion.culturalInsight}
            </Text>
          </View>
        )}
      </ScrollView>

      {hasAnswered && (
        <View style={[styles.bottomBar, { borderTopColor: palette.border, backgroundColor: palette.background }]}>
          <Pressable
            onPress={advance}
            style={[styles.primaryBtn, { backgroundColor: palette.primary }]}>
            <Text style={styles.primaryBtnText}>
              {currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12 },
  closeBtn: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  progressWrapper: { flex: 1 },
  progressTrack: { height: 8, borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 999 },
  counterText: { fontSize: 13, fontWeight: '700' },
  scrollContent: { padding: 20, gap: 18 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  tagText: { fontSize: 12, fontWeight: '700' },
  questionText: { fontSize: 21, fontWeight: '800', lineHeight: 29 },
  optionsList: { gap: 12 },
  insightCard: { padding: 16, borderRadius: 18, borderWidth: 1, gap: 8 },
  insightHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  insightTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  insightBody: { fontSize: 14, lineHeight: 21 },
  bottomBar: { padding: 20, borderTopWidth: 1 },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 15, borderRadius: 16 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});
