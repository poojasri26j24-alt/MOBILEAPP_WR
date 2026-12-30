import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useCulturalCatalog, useLearnerSummary } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';
import { ThemePreference, themeStore, useThemePreference } from '@/stores';

const THEME_OPTIONS: { label: string; value: ThemePreference; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: 'System', value: 'system', icon: 'phone-portrait-outline' },
  { label: 'Light', value: 'light', icon: 'sunny-outline' },
  { label: 'Dark', value: 'dark', icon: 'moon-outline' },
];

export function ProfileScreen() {
  const { palette } = useThemePalette();
  const themePreference = useThemePreference();
  const { topics, badges } = useCulturalCatalog();
  const { progress, level, rankTitle } = useLearnerSummary();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenHeader eyebrow="LEARNER PROFILE" title="Your Journey" />

        <LinearGradient
          colors={['#1E1B4B', '#3730A3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileBanner}>
          <View style={styles.avatarCircle}>
            <Ionicons name="compass" size={30} color="#FDE68A" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.rankBadge}>{rankTitle} • LVL {level}</Text>
            <Text style={styles.learnerName}>Quizora Learner</Text>
            <Text style={styles.learnerSub}>
              {progress.totalXp} XP • {progress.streakDays}-Day Learning Streak
            </Text>
          </View>
        </LinearGradient>

        {/* Appearance / Theme Switcher */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.h3, { color: palette.text }]}>Appearance</Text>
          <View style={styles.themeRow}>
            {THEME_OPTIONS.map((option) => {
              const active = themePreference === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => themeStore.setPreference(option.value)}
                  style={[
                    styles.themeBtn,
                    {
                      backgroundColor: active ? palette.primary : palette.surfaceMuted,
                    },
                  ]}>
                  <Ionicons
                    name={option.icon}
                    size={16}
                    color={active ? '#FFFFFF' : palette.textSecondary}
                  />
                  <Text
                    style={[
                      Typography.caption,
                      { color: active ? '#FFFFFF' : palette.textSecondary },
                    ]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.h3, { color: palette.text }]}>Cultural Mastery</Text>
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
                    <Text style={[Typography.caption, { color: palette.textSecondary }]}>{pct}%</Text>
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

        <Text style={[Typography.h2, { color: palette.text }]}>Achievements</Text>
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
                <Text style={[Typography.h3, { color: palette.text, fontSize: 14 }]}>
                  {badge.title}
                </Text>
                <Text style={[styles.badgeDesc, { color: palette.textSecondary }]}>
                  {badge.description}
                </Text>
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
  scrollContent: { padding: Spacing.xl, paddingBottom: 32, gap: Spacing.lg },
  profileBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    padding: Spacing.xl,
    borderRadius: Radii.xl,
  },
  avatarCircle: {
    width: 58,
    height: 58,
    borderRadius: Radii.lg,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankBadge: { color: '#FDE68A', fontSize: 11, fontWeight: '800', letterSpacing: 1.1 },
  learnerName: { color: '#FFFFFF', fontSize: 21, fontWeight: '800', marginTop: 2 },
  learnerSub: { color: 'rgba(255,255,255,0.82)', fontSize: 13, marginTop: 2 },
  sectionCard: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  themeRow: { flexDirection: 'row', gap: Spacing.sm },
  themeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: Radii.sm,
  },
  masteryList: { gap: Spacing.md },
  masteryItem: { gap: 6 },
  masteryLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  masteryLabel: { fontSize: 14, fontWeight: '600' },
  track: { height: 8, borderRadius: Radii.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: Radii.pill },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  badgeCard: {
    width: '48%',
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  badgeIcon: {
    width: 42,
    height: 42,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDesc: { fontSize: 12, lineHeight: 17 },
});
