import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCulturalCatalog, useLearnerSummary } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function ProfileScreen() {
  const { palette } = useThemePalette();
  const { topics, badges } = useCulturalCatalog();
  const { progress, level, rankTitle } = useLearnerSummary();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#1E1B4B', '#312E81']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileBanner}>
          <View style={styles.avatarCircle}>
            <Ionicons name="compass" size={32} color="#FDE68A" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.rankBadge}>{rankTitle} • LVL {level}</Text>
            <Text style={styles.learnerName}>Quizora Learner</Text>
            <Text style={styles.learnerSub}>
              {progress.totalXp} XP • {progress.streakDays}-Day Learning Streak
            </Text>
          </View>
        </LinearGradient>

        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>Cultural Mastery</Text>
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
                    <Text style={[styles.masteryPct, { color: palette.textSecondary }]}>{pct}%</Text>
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

        <Text style={[styles.badgesHeading, { color: palette.text }]}>Achievements</Text>
        <View style={styles.badgesGrid}>
          {badges.map((badge) => {
            const unlocked = progress.unlockedBadgeIds.includes(badge.id);
            return (
              <View
                key={badge.id}
                style={[
                  styles.badgeCard,
                  {
                    backgroundColor: palette.surface,
                    borderColor: unlocked ? palette.accent : palette.border,
                    opacity: unlocked ? 1 : 0.6,
                  },
                ]}>
                <View
                  style={[
                    styles.badgeIcon,
                    { backgroundColor: unlocked ? palette.accentSoft : palette.surfaceMuted },
                  ]}>
                  <Ionicons
                    name={badge.icon as keyof typeof Ionicons.glyphMap}
                    size={22}
                    color={unlocked ? palette.accent : palette.textMuted}
                  />
                </View>
                <Text style={[styles.badgeTitle, { color: palette.text }]}>{badge.title}</Text>
                <Text style={[styles.badgeDesc, { color: palette.textSecondary }]}>{badge.description}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 32, gap: 18 },
  profileBanner: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 20, borderRadius: 24 },
  avatarCircle: { width: 62, height: 62, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' },
  rankBadge: { color: '#FDE68A', fontSize: 11, fontWeight: '800', letterSpacing: 1.1 },
  learnerName: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginTop: 2 },
  learnerSub: { color: 'rgba(255,255,255,0.82)', fontSize: 13, marginTop: 2 },
  sectionCard: { padding: 18, borderRadius: 20, borderWidth: 1, gap: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  masteryList: { gap: 14 },
  masteryItem: { gap: 6 },
  masteryLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  masteryLabel: { fontSize: 14, fontWeight: '600' },
  masteryPct: { fontSize: 13, fontWeight: '700' },
  track: { height: 8, borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 999 },
  badgesHeading: { fontSize: 18, fontWeight: '800' },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  badgeCard: { width: '48%', padding: 16, borderRadius: 18, borderWidth: 1, gap: 8 },
  badgeIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeTitle: { fontSize: 14, fontWeight: '800' },
  badgeDesc: { fontSize: 12, lineHeight: 17 },
});
