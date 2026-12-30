import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterChips, ScreenHeader, SpotlightCard } from '@/components/quizora';
import { EXPLORE_REGION_FILTERS } from '@/constants/quiz-config';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useCulturalCatalog } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function ExploreScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const { topics, spotlights } = useCulturalCatalog('All', selectedFilter);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="CULTURAL ATLAS"
          title="Explore Traditions"
          subtitle="Dive into living heritage, ancient records, and global crafts before testing your knowledge."
        />

        <FilterChips
          options={EXPLORE_REGION_FILTERS}
          selected={selectedFilter}
          onSelect={setSelectedFilter}
        />

        <View style={styles.list}>
          {spotlights.map((spotlight) => (
            <SpotlightCard
              key={spotlight.id}
              spotlight={spotlight}
              onPressQuiz={(topicId) => router.push(`/learn/${topicId}` as Href)}
            />
          ))}
        </View>

        <Text style={[Typography.h2, { color: palette.text, marginTop: Spacing.xs }]}>
          Did You Know?
        </Text>
        <View style={styles.list}>
          {topics.map((topic) => (
            <Pressable
              key={topic.id}
              onPress={() => router.push(`/learn/${topic.id}` as Href)}
              style={[styles.factRow, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Ionicons name="book-outline" size={20} color={palette.accent} style={{ marginTop: 2 }} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={[Typography.h3, { color: palette.text, fontSize: 15 }]}>{topic.title}</Text>
                <Text style={[Typography.body, { color: palette.textSecondary, fontSize: 13 }]}>
                  {topic.factHighlight}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={palette.textMuted} style={{ alignSelf: 'center' }} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.xl, paddingBottom: 32, gap: Spacing.lg },
  list: { gap: Spacing.md },
  factRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
});
