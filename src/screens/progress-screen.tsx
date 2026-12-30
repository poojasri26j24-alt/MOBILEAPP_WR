import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useCulturalCatalog, useLearnerSummary } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function ProgressScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const { topics } = useCulturalCatalog();
  const { progress, level, rankTitle } = useLearnerSummary();

  const completedCount = Object.keys(progress.topicProgress).length;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="LEARNING ANALYTICS"
          title="Your Progress"
          subtitle={`${rankTitle} • Level ${level}`}
        />

        {/* Summary KPI Row */}
        <View style={styles.kpiRow}>
          <View style={[styles.kpiCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="star" size={20} color={palette.accent} />
            <Text style={[Typography.h2, { color: palette.text }]}>{progress.totalXp}</Text>
            <Text style={[Typography.caption, { color: palette.textSecondary }]}>Total XP</Text>
          </View>
          <View style={[styles.kpiCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="flame" size={20} color={palette.terracotta} />
            <Text style={[Typography.h2, { color: palette.text }]}>{progress.streakDays}d</Text>
            <Text style={[Typography.caption, { color: palette.textSecondary }]}>Streak</Text>
          </View>
          <View style={[styles.kpiCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="checkmark-done" size={20} color={palette.emerald} />
            <Text style={[Typography.h2, { color: palette.text }]}>
              {completedCount}/{topics.length}
            </Text>
            <Text style={[Typography.caption, { color: palette.textSecondary }]}>Decks</Text>
          </View>
        </View>

        {/* Mastery Breakdown */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.h3, { color: palette.text }]}>Topic Mastery</Text>
          <View style={styles.masteryList}>
            {topics.map((topic) => {
              const record = progress.topicProgress[topic.id];
              const pct = record
                ? Math.round((record.bestScore / Math.max(record.totalQuestions, 1)) * 100)
                : 0;
              return (
                <View key={topic.id} style={styles.masteryItem}>
                  <View style={styles.masteryLabelRow}>
                    <Text style={[styles.masteryLabel, { color: palette.text }]}>{topic.title}</Text>
                    <Text style={[Typography.caption, { color: palette.textSecondary }]}>
                      {record ? `${record.bestScore}/${record.totalQuestions} (${pct}%)` : 'Not started'}
                    </Text>
                  </View>
                  <View style={[styles.track, { backgroundColor: palette.surfaceMuted }]}>
                    <View
                      style={[
                        styles.fill,
                        { width: `${pct}%`, backgroundColor: topic.gradient[0] },
                      ]}
                    />
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Recent Quiz Activity */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.h3, { color: palette.text }]}>Recent Quiz Sessions</Text>
          {progress.recentAttempts.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={[Typography.body, { color: palette.textSecondary }]}>
                Complete a cultural quiz to see your session history here.
              </Text>
              <Pressable
                onPress={() => router.push('/(tabs)/quiz' as Href)}
                style={[styles.ctaBtn, { backgroundColor: palette.primary }]}>
                <Text style={[Typography.button, { color: '#FFFFFF' }]}>Start a Quiz</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.attemptList}>
              {progress.recentAttempts.slice(0, 5).map((attempt) => {
                const topic = topics.find((t) => t.id === attempt.topicId);
                return (
                  <Pressable
                    key={attempt.id}
                    onPress={() => router.push(`/quiz/${attempt.topicId}`)}
                    style={[styles.attemptRow, { backgroundColor: palette.surfaceMuted }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[Typography.h3, { color: palette.text, fontSize: 14 }]}>
                        {topic?.title ?? attempt.topicId}
                      </Text>
                      <Text style={[Typography.caption, { color: palette.textSecondary }]}>
                        {attempt.score}/{attempt.totalQuestions} correct • {attempt.accuracy}%
                      </Text>
                    </View>
                    <Text style={[Typography.caption, { color: palette.accent }]}>
                      +{attempt.xpEarned} XP
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.xl, paddingBottom: 32, gap: Spacing.lg },
  kpiRow: { flexDirection: 'row', gap: Spacing.md },
  kpiCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: 4,
  },
  sectionCard: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  masteryList: { gap: Spacing.md },
  masteryItem: { gap: 6 },
  masteryLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  masteryLabel: { fontSize: 14, fontWeight: '600' },
  track: { height: 8, borderRadius: Radii.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: Radii.pill },
  emptyState: { gap: Spacing.md },
  ctaBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 11,
    borderRadius: Radii.sm,
  },
  attemptList: { gap: Spacing.sm },
  attemptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radii.sm,
  },
});
