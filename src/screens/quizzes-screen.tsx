import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterChips, ScreenHeader, TopicCard } from '@/components/quizora';
import { DIFFICULTY_OPTIONS } from '@/constants/quiz-config';
import { Spacing } from '@/constants/quizora-theme';
import { useCulturalCatalog } from '@/hooks/use-cultural-catalog';
import { useThemePalette } from '@/hooks/use-theme-palette';
import { Difficulty } from '@/types';

export function QuizzesScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const { topics } = useCulturalCatalog(difficulty);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="INTERACTIVE QUIZZES"
          title="Quiz Hub"
          subtitle="Select a cultural deck to earn XP and unlock regional insights."
        />

        <FilterChips
          options={DIFFICULTY_OPTIONS}
          selected={difficulty}
          onSelect={setDifficulty}
        />

        <View style={styles.deckList}>
          {topics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              variant="list"
              onPress={(id) => router.push(`/quiz/${id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.xl, paddingBottom: 32, gap: Spacing.lg },
  deckList: { gap: Spacing.md },
});
