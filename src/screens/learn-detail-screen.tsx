import { Ionicons } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';
import { culturalService } from '@/services';

export function LearnDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { palette } = useThemePalette();

  const category =
    (id ? culturalService.getTopicById(id) : undefined) ??
    culturalService.getFeaturedTopic();
  const learningTopics = culturalService.getLearningTopicsByCategory(category.id);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/learn' as Href);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <Pressable
          onPress={handleBack}
          style={[styles.backBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="arrow-back" size={20} color={palette.text} />
        </Pressable>
        <Text style={[Typography.h3, { color: palette.text, flex: 1 }]} numberOfLines={1}>
          {category.title}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.heroCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <CulturalIllustration variant={category.id} size={72} />
          <View style={styles.heroText}>
            <Text style={[Typography.eyebrow, { color: palette.accent }]}>{category.region}</Text>
            <Text style={[Typography.h1, { color: palette.text, fontSize: 22 }]}>{category.title}</Text>
            <Text style={[Typography.body, { color: palette.textSecondary }]}>{category.subtitle}</Text>
          </View>
        </View>

        <View style={[styles.highlightCard, { backgroundColor: palette.primaryLight, borderColor: palette.border }]}>
          <Text style={[Typography.eyebrow, { color: palette.primary }]}>KEY CULTURAL FACT</Text>
          <Text style={[Typography.body, { color: palette.text }]}>{category.factHighlight}</Text>
        </View>

        <Text style={[Typography.h2, { color: palette.text }]}>
          Learning Topics ({learningTopics.length})
        </Text>
        <View style={styles.topicsList}>
          {learningTopics.map((topic, idx) => (
            <Pressable
              key={topic.id}
              onPress={() => router.push(`/topic/${topic.id}` as Href)}
              style={({ pressed }) => [
                styles.topicRow,
                { backgroundColor: palette.surface, borderColor: palette.border },
                pressed && { opacity: 0.88 },
              ]}>
              <View style={[styles.indexBadge, { backgroundColor: palette.surfaceMuted }]}>
                <Text style={[Typography.caption, { color: palette.primary }]}>{idx + 1}</Text>
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={[Typography.h3, { color: palette.text }]}>{topic.title}</Text>
                <Text style={[Typography.body, { color: palette.textSecondary, fontSize: 13 }]} numberOfLines={2}>
                  {topic.introduction}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { borderTopColor: palette.border, backgroundColor: palette.background }]}>
        <Pressable
          onPress={() => router.push(`/quiz/${category.id}`)}
          style={[styles.primaryBtn, { backgroundColor: palette.primary }]}>
          <Ionicons name="sparkles" size={18} color="#FFFFFF" />
          <Text style={[Typography.button, { color: '#FFFFFF' }]}>Start Category Quiz</Text>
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
  scrollContent: { padding: Spacing.xl, gap: Spacing.lg, paddingBottom: 32 },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  heroText: { flex: 1, gap: 4 },
  highlightCard: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  topicsList: { gap: Spacing.md },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  indexBadge: {
    width: 32,
    height: 32,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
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
