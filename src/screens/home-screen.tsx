import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration, ScreenHeader, TopicCard } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useCulturalCatalog, useLearnerSummary } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function HomeScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const { topics, featuredTopic } = useCulturalCatalog();
  const { progress } = useLearnerSummary();

  const openQuiz = (topicId: string) => router.push(`/quiz/${topicId}`);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="QUIZORA"
          title="Discover World Cultures"
          rightSlot={
            <View style={[styles.streakPill, { backgroundColor: palette.accentSoft }]}>
              <Ionicons name="flame" size={15} color={palette.accent} />
              <Text style={[Typography.caption, { color: palette.accent }]}>
                {progress.streakDays}d Streak
              </Text>
            </View>
          }
        />

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <View style={[styles.statIconBox, { backgroundColor: palette.primaryLight }]}>
              <Ionicons name="trophy-outline" size={18} color={palette.primary} />
            </View>
            <View>
              <Text style={[Typography.h3, { color: palette.text }]}>{progress.totalXp} XP</Text>
              <Text style={[Typography.caption, { color: palette.textSecondary }]}>Cultural XP</Text>
            </View>
          </View>
          <View style={[styles.statCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <View style={[styles.statIconBox, { backgroundColor: palette.emeraldSoft }]}>
              <Ionicons name="globe-outline" size={18} color={palette.emerald} />
            </View>
            <View>
              <Text style={[Typography.h3, { color: palette.text }]}>
                {progress.regionsExplored} Regions
              </Text>
              <Text style={[Typography.caption, { color: palette.textSecondary }]}>Explored</Text>
            </View>
          </View>
        </View>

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
                  <Ionicons name="sunny" size={13} color="#FEF3C7" />
                  <Text style={styles.heroBadgeText}>DAILY CHALLENGE</Text>
                </View>
                <Text style={styles.heroTitle}>{featuredTopic.title}</Text>
                <Text style={styles.heroSubtitle} numberOfLines={2}>
                  {featuredTopic.subtitle}
                </Text>
              </View>
              <CulturalIllustration variant="hero-globe" size={82} />
            </View>

            <View style={styles.heroFooter}>
              <Text style={styles.heroMetaText}>
                {featuredTopic.questionCount} Questions • +{featuredTopic.xpReward} XP
              </Text>
              <View style={styles.heroCta}>
                <Text style={styles.heroCtaText}>Play Now</Text>
                <Ionicons name="arrow-forward" size={15} color="#1E1B4B" />
              </View>
            </View>
          </LinearGradient>
        </Pressable>

        <View style={[styles.factCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <View style={styles.factHeader}>
            <View style={[styles.factIconBox, { backgroundColor: palette.primaryLight }]}>
              <Ionicons name="bulb-outline" size={17} color={palette.primary} />
            </View>
            <Text style={[Typography.eyebrow, { color: palette.primary }]}>CULTURAL INSIGHT</Text>
          </View>
          <Text style={[Typography.body, { color: palette.text }]}>
            In West African Mande societies, Griots are living archives—preserving centuries of royal genealogies, proverbs, and history through song and the 21-string kora.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[Typography.h2, { color: palette.text }]}>Cultural Pathways</Text>
          <Pressable onPress={() => router.push('/(tabs)/quiz' as Href)}>
            <Text style={[Typography.caption, { color: palette.primary, fontSize: 13 }]}>See All</Text>
          </Pressable>
        </View>

        <View style={styles.grid}>
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} variant="grid" onPress={openQuiz} />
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
  factCard: { padding: Spacing.lg, borderRadius: Radii.lg, borderWidth: 1, gap: Spacing.sm },
  factHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  factIconBox: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  pressed: { opacity: 0.9 },
});
