import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopicCard } from '@/components/quizora';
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
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.brandEyebrow, { color: palette.accent }]}>QUIZORA</Text>
            <Text style={[styles.greetingTitle, { color: palette.text }]}>
              Discover World Cultures
            </Text>
          </View>
          <View style={[styles.streakPill, { backgroundColor: palette.accentSoft }]}>
            <Ionicons name="flame" size={16} color={palette.accent} />
            <Text style={[styles.streakText, { color: palette.accent }]}>
              {progress.streakDays} Day Streak
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="trophy-outline" size={20} color={palette.primary} />
            <View>
              <Text style={[styles.statValue, { color: palette.text }]}>{progress.totalXp} XP</Text>
              <Text style={[styles.statLabel, { color: palette.textSecondary }]}>Cultural XP</Text>
            </View>
          </View>
          <View style={[styles.statCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="globe-outline" size={20} color={palette.emerald} />
            <View>
              <Text style={[styles.statValue, { color: palette.text }]}>
                {progress.regionsExplored} Regions
              </Text>
              <Text style={[styles.statLabel, { color: palette.textSecondary }]}>Explored</Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => openQuiz(featuredTopic.id)}
          style={({ pressed }) => [styles.heroWrapper, pressed && styles.pressed]}>
          <LinearGradient
            colors={['#1E1B4B', '#4338CA', '#D97706']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}>
            <View style={styles.heroBadge}>
              <Ionicons name="sunny" size={14} color="#FEF3C7" />
              <Text style={styles.heroBadgeText}>DAILY CULTURAL CHALLENGE</Text>
            </View>
            <Text style={styles.heroTitle}>{featuredTopic.title}</Text>
            <Text style={styles.heroSubtitle}>{featuredTopic.subtitle}</Text>
            <View style={styles.heroFooter}>
              <Text style={styles.heroMetaText}>
                {featuredTopic.questionCount} Questions • +{featuredTopic.xpReward} XP
              </Text>
              <View style={styles.heroCta}>
                <Text style={styles.heroCtaText}>Play Now</Text>
                <Ionicons name="arrow-forward" size={16} color="#1E1B4B" />
              </View>
            </View>
          </LinearGradient>
        </Pressable>

        <View style={[styles.factCard, { backgroundColor: palette.surfaceElevated, borderColor: palette.border }]}>
          <View style={styles.factHeader}>
            <View style={[styles.factIconBox, { backgroundColor: palette.primaryLight }]}>
              <Ionicons name="bulb-outline" size={18} color={palette.primary} />
            </View>
            <Text style={[styles.factLabel, { color: palette.primary }]}>CULTURAL INSIGHT</Text>
          </View>
          <Text style={[styles.factBody, { color: palette.text }]}>
            In West African Mande societies, Griots are living archives—preserving centuries of royal genealogies, proverbs, and history through song and the 21-string kora.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>Cultural Pathways</Text>
          <Pressable onPress={() => router.push('/(tabs)/quizzes')}>
            <Text style={[styles.seeAllText, { color: palette.primary }]}>See All</Text>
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
  scrollContent: { padding: 20, paddingBottom: 32, gap: 18 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandEyebrow: { fontSize: 12, fontWeight: '800', letterSpacing: 1.8 },
  greetingTitle: { fontSize: 24, fontWeight: '800', marginTop: 2 },
  streakPill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  streakText: { fontSize: 13, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 12 },
  statCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderWidth: 1 },
  statValue: { fontSize: 16, fontWeight: '700' },
  statLabel: { fontSize: 12 },
  heroWrapper: { borderRadius: 24, overflow: 'hidden', elevation: 4 },
  heroCard: { padding: 22, borderRadius: 24, gap: 10 },
  heroBadge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, backgroundColor: 'rgba(255,255,255,0.16)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  heroBadgeText: { color: '#FEF3C7', fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  heroTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '800', marginTop: 4 },
  heroSubtitle: { color: 'rgba(255,255,255,0.88)', fontSize: 14, lineHeight: 20 },
  heroFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  heroMetaText: { color: '#FDE68A', fontSize: 13, fontWeight: '600' },
  heroCta: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FFFFFF', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999 },
  heroCtaText: { color: '#1E1B4B', fontSize: 13, fontWeight: '800' },
  factCard: { padding: 16, borderRadius: 18, borderWidth: 1, gap: 10 },
  factHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  factIconBox: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  factLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  factBody: { fontSize: 14, lineHeight: 21 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  seeAllText: { fontSize: 14, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  pressed: { opacity: 0.88, transform: [{ scale: 0.985 }] },
});
