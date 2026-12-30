import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration, ScreenHeader, TopicCard } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useCulturalCatalog, useLearnerSummary } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';
import { getTimeGreeting } from '@/utils/quiz-helpers';

export function HomeScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const { topics, featuredTopic } = useCulturalCatalog();
  const {
    progress,
    completedTopicsCount,
    totalTopicsCount,
    overallMasteryPct,
    dailyGoalPct,
    continueTopic,
    recommendedTopics,
  } = useLearnerSummary();

  const openQuiz = (topicId: string) => router.push(`/quiz/${topicId}`);
  const openLearnDetail = (topicId: string) => router.push(`/learn/${topicId}` as Href);

  const continueRecord = progress.topicProgress[continueTopic.id];
  const dailyChallengeDone = Boolean(progress.topicProgress[featuredTopic.id]);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Welcome Message */}
        <ScreenHeader
          eyebrow={`${getTimeGreeting()} • QUIZORA`}
          title="Welcome Back, Explorer"
          subtitle="Build your cultural knowledge one story and quiz at a time."
          rightSlot={
            <View style={[styles.streakPill, { backgroundColor: palette.accentSoft }]}>
              <Ionicons name="flame" size={15} color={palette.accent} />
              <Text style={[Typography.caption, { color: palette.accent }]}>
                {progress.streakDays}d
              </Text>
            </View>
          }
        />

        {/* Total Points & Learning Progress */}
        <View style={styles.statsRow}>
          <Pressable
            onPress={() => router.push('/(tabs)/progress' as Href)}
            style={[styles.statCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <View style={[styles.statIconBox, { backgroundColor: palette.primaryLight }]}>
              <Ionicons name="star" size={18} color={palette.primary} />
            </View>
            <View>
              <Text style={[Typography.h3, { color: palette.text }]}>{progress.totalXp} pts</Text>
              <Text style={[Typography.caption, { color: palette.textSecondary }]}>Total Points</Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => router.push('/(tabs)/progress' as Href)}
            style={[styles.statCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <View style={[styles.statIconBox, { backgroundColor: palette.emeraldSoft }]}>
              <Ionicons name="trending-up" size={18} color={palette.emerald} />
            </View>
            <View>
              <Text style={[Typography.h3, { color: palette.text }]}>
                {overallMasteryPct}% ({completedTopicsCount}/{totalTopicsCount})
              </Text>
              <Text style={[Typography.caption, { color: palette.textSecondary }]}>
                Learning Progress
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Daily Learning Goal */}
        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <View style={styles.rowBetween}>
            <View style={styles.rowCenter}>
              <Ionicons name="flag-outline" size={18} color={palette.primary} />
              <Text style={[Typography.h3, { color: palette.text }]}>Daily Learning Goal</Text>
            </View>
            <Text style={[Typography.caption, { color: palette.accent }]}>
              {progress.dailyXpEarned} / {progress.dailyGoalXp} XP
            </Text>
          </View>
          <View style={[styles.track, { backgroundColor: palette.surfaceMuted }]}>
            <View
              style={[
                styles.fill,
                {
                  width: `${dailyGoalPct}%`,
                  backgroundColor: dailyGoalPct >= 100 ? palette.emerald : palette.primary,
                },
              ]}
            />
          </View>
          <Text style={[Typography.caption, { color: palette.textSecondary }]}>
            {dailyGoalPct >= 100
              ? 'Daily goal reached! Keep exploring new regions.'
              : `Earn ${Math.max(0, progress.dailyGoalXp - progress.dailyXpEarned)} more XP today to hit your goal.`}
          </Text>
        </View>

        {/* Daily Challenge */}
        <Pressable
          onPress={() => openQuiz(featuredTopic.id)}
          style={({ pressed }) => [styles.heroWrapper, pressed && styles.pressed]}>
          <LinearGradient
            colors={['#1E1B4B', '#3730A3', '#D97706']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}>
            <View style={styles.heroMainRow}>
              <View style={styles.heroTextCol}>
                <View style={styles.heroBadge}>
                  <Ionicons
                    name={dailyChallengeDone ? 'checkmark-circle' : 'sunny'}
                    size={13}
                    color="#FEF3C7"
                  />
                  <Text style={styles.heroBadgeText}>
                    {dailyChallengeDone ? 'CHALLENGE COMPLETED' : 'DAILY CHALLENGE'}
                  </Text>
                </View>
                <Text style={styles.heroTitle}>{featuredTopic.title}</Text>
                <Text style={styles.heroSubtitle} numberOfLines={2}>
                  {featuredTopic.subtitle}
                </Text>
              </View>
              <CulturalIllustration variant="hero-globe" size={80} />
            </View>

            <View style={styles.heroFooter}>
              <Text style={styles.heroMetaText}>
                {featuredTopic.questionCount} Questions • +{featuredTopic.xpReward} XP
              </Text>
              <View style={styles.heroCta}>
                <Text style={styles.heroCtaText}>
                  {dailyChallengeDone ? 'Replay' : 'Play Now'}
                </Text>
                <Ionicons name="arrow-forward" size={15} color="#1E1B4B" />
              </View>
            </View>
          </LinearGradient>
        </Pressable>

        {/* Continue Learning */}
        <View style={styles.sectionHeader}>
          <Text style={[Typography.h2, { color: palette.text }]}>Continue Learning</Text>
        </View>
        <Pressable
          onPress={() => openLearnDetail(continueTopic.id)}
          style={({ pressed }) => [
            styles.continueCard,
            { backgroundColor: palette.surface, borderColor: palette.border },
            pressed && styles.pressed,
          ]}>
          <CulturalIllustration variant={continueTopic.id} size={56} />
          <View style={styles.continueText}>
            <Text style={[Typography.eyebrow, { color: palette.primary }]}>
              {continueRecord ? 'RESUME PATHWAY' : 'START YOUR FIRST PATHWAY'}
            </Text>
            <Text style={[Typography.h3, { color: palette.text }]}>{continueTopic.title}</Text>
            <Text style={[Typography.caption, { color: palette.textSecondary }]}>
              {continueRecord
                ? `Best score: ${continueRecord.bestScore}/${continueRecord.totalQuestions}`
                : `${continueTopic.questionCount} questions • ${continueTopic.region}`}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={palette.textMuted} />
        </Pressable>

        {/* Explore Culture and Heritage */}
        <Pressable
          onPress={() => router.push('/(tabs)/learn' as Href)}
          style={({ pressed }) => [
            styles.exploreBanner,
            { backgroundColor: palette.primaryLight, borderColor: palette.border },
            pressed && styles.pressed,
          ]}>
          <View style={[styles.exploreIcon, { backgroundColor: palette.surface }]}>
            <Ionicons name="earth" size={24} color={palette.primary} />
          </View>
          <View style={styles.exploreText}>
            <Text style={[Typography.h3, { color: palette.text }]}>
              Explore Culture & Heritage
            </Text>
            <Text style={[Typography.caption, { color: palette.textSecondary }]}>
              Browse regional spotlights, ancient crafts, and living traditions
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color={palette.primary} />
        </Pressable>

        {/* Popular Topics */}
        <View style={styles.sectionHeader}>
          <Text style={[Typography.h2, { color: palette.text }]}>Popular Topics</Text>
          <Pressable onPress={() => router.push('/(tabs)/quiz' as Href)}>
            <Text style={[Typography.caption, { color: palette.primary, fontSize: 13 }]}>See All</Text>
          </Pressable>
        </View>
        <View style={styles.grid}>
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} variant="grid" onPress={openQuiz} />
          ))}
        </View>

        {/* Recommended Quizzes */}
        <View style={styles.sectionHeader}>
          <Text style={[Typography.h2, { color: palette.text }]}>Recommended Quizzes</Text>
        </View>
        <View style={styles.list}>
          {recommendedTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} variant="list" onPress={openQuiz} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.xl, paddingBottom: 32, gap: Spacing.lg },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
  },
  statsRow: { flexDirection: 'row', gap: Spacing.md },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  statIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  track: {
    height: 8,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  heroWrapper: { borderRadius: Radii.xl, overflow: 'hidden', elevation: 3 },
  heroCard: { padding: Spacing.xl, borderRadius: Radii.xl, gap: Spacing.md },
  heroMainRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  heroTextCol: { flex: 1, gap: 6 },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  heroBadgeText: { color: '#FEF3C7', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  heroSubtitle: { color: 'rgba(255,255,255,0.88)', fontSize: 13, lineHeight: 19 },
  heroFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  heroMetaText: { color: '#FDE68A', fontSize: 13, fontWeight: '600' },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.pill,
  },
  heroCtaText: { color: '#1E1B4B', fontSize: 13, fontWeight: '800' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.xs },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  continueText: { flex: 1, gap: 3 },
  exploreBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  exploreIcon: {
    width: 44,
    height: 44,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exploreText: { flex: 1, gap: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  list: { gap: Spacing.md },
  pressed: { opacity: 0.9 },
});
