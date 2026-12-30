import { Ionicons } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';
import { culturalService } from '@/services';
import { progressStore, useProgressStore } from '@/stores';

export function TopicLessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { palette } = useThemePalette();
  const progress = useProgressStore();

  const lesson =
    (id ? culturalService.getLearningTopicById(id) : undefined) ??
    culturalService.getLearningTopicsByCategory('indian-culture')[0];
  const category = culturalService.getTopicById(lesson.categoryId);
  const relatedTopics = culturalService.getRelatedLearningTopics(lesson.id);
  const isBookmarked = progress.bookmarkedTopicIds.includes(lesson.id);

  useEffect(() => {
    progressStore.recordTopicOpened(lesson.id);
  }, [lesson.id]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(`/learn/${lesson.categoryId}` as Href);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
      {/* Top Navigation */}
      <View style={styles.topBar}>
        <Pressable
          onPress={handleBack}
          style={[styles.backBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="arrow-back" size={20} color={palette.text} />
        </Pressable>
        <Text style={[Typography.h3, { color: palette.text, flex: 1 }]} numberOfLines={1}>
          {category?.title ?? 'Cultural Topic'}
        </Text>
        <Pressable
          onPress={() => progressStore.toggleBookmarkTopic(lesson.id)}
          style={[styles.backBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons
            name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={isBookmarked ? palette.accent : palette.text}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 1. Topic Title & Illustration */}
        <View style={[styles.titleCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <CulturalIllustration variant={lesson.categoryId} size={60} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[Typography.eyebrow, { color: palette.accent }]}>
              {category?.title ?? 'CULTURAL LEARNING'}
            </Text>
            <Text style={[Typography.h1, { color: palette.text, fontSize: 22, lineHeight: 28 }]}>
              {lesson.title}
            </Text>
          </View>
        </View>

        {/* 2. Introduction */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.eyebrow, { color: palette.primary }]}>INTRODUCTION</Text>
          <Text style={[Typography.body, { color: palette.text }]}>{lesson.introduction}</Text>
        </View>

        {/* 3. Important Facts */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.eyebrow, { color: palette.primary }]}>IMPORTANT FACTS</Text>
          <View style={styles.bulletList}>
            {lesson.importantFacts.map((fact) => (
              <View key={fact} style={styles.bulletRow}>
                <Ionicons name="checkmark-circle" size={17} color={palette.emerald} style={{ marginTop: 2 }} />
                <Text style={[Typography.body, { color: palette.text, flex: 1 }]}>{fact}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 4. Examples */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.eyebrow, { color: palette.primary }]}>EXAMPLES</Text>
          <View style={styles.bulletList}>
            {lesson.examples.map((example) => (
              <View key={example} style={styles.bulletRow}>
                <Ionicons name="ellipse" size={8} color={palette.accent} style={{ marginTop: 7 }} />
                <Text style={[Typography.body, { color: palette.text, flex: 1 }]}>{example}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 5. Interesting Information */}
        <View style={[styles.calloutCard, { backgroundColor: palette.accentSoft, borderColor: palette.border }]}>
          <View style={styles.calloutHeader}>
            <Ionicons name="bulb" size={18} color={palette.accent} />
            <Text style={[Typography.eyebrow, { color: palette.accent }]}>INTERESTING INFORMATION</Text>
          </View>
          <Text style={[Typography.body, { color: palette.text }]}>{lesson.interestingInfo}</Text>
        </View>

        {/* 6. Detailed Explanation */}
        <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[Typography.eyebrow, { color: palette.primary }]}>DETAILED EXPLANATION</Text>
          <Text style={[Typography.body, { color: palette.text }]}>{lesson.detailedExplanation}</Text>
        </View>

        {/* 7. Related Topics */}
        {relatedTopics.length > 0 && (
          <View style={styles.relatedSection}>
            <Text style={[Typography.h2, { color: palette.text }]}>Related Topics</Text>
            <View style={styles.relatedList}>
              {relatedTopics.map((rel) => (
                <Pressable
                  key={rel.id}
                  onPress={() => router.push(`/topic/${rel.id}` as Href)}
                  style={({ pressed }) => [
                    styles.relatedCard,
                    { backgroundColor: palette.surface, borderColor: palette.border },
                    pressed && { opacity: 0.85 },
                  ]}>
                  <CulturalIllustration variant={rel.categoryId} size={42} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[Typography.h3, { color: palette.text, fontSize: 15 }]}>
                      {rel.title}
                    </Text>
                    <Text style={[Typography.caption, { color: palette.textSecondary }]} numberOfLines={1}>
                      {rel.introduction}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.bottomBar, { borderTopColor: palette.border, backgroundColor: palette.background }]}>
        <Pressable
          onPress={() => router.push(`/quiz/${lesson.categoryId}` as Href)}
          style={[styles.primaryBtn, { backgroundColor: palette.primary }]}>
          <Ionicons name="sparkles" size={18} color="#FFFFFF" />
          <Text style={[Typography.button, { color: '#FFFFFF' }]}>Practice Category Quiz</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: Radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 32 },
  titleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  sectionCard: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  bulletList: { gap: Spacing.sm },
  bulletRow: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start' },
  calloutCard: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  calloutHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  relatedSection: { gap: Spacing.md, marginTop: Spacing.xs },
  relatedList: { gap: Spacing.sm },
  relatedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  bottomBar: { padding: Spacing.xl, borderTopWidth: 1 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 15,
    borderRadius: Radii.md,
  },
});
