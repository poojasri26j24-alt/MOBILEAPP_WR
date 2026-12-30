import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterChips, TopicCard } from '@/components/quizora';
import { DIFFICULTY_OPTIONS } from '@/constants/quiz-config';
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
        <Text style={[styles.eyebrow, { color: palette.accent }]}>INTERACTIVE QUIZZES</Text>
        <Text style={[styles.title, { color: palette.text }]}>Quiz Hub</Text>
        <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
          Select a cultural deck to earn XP and unlock regional insights.
        </Text>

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
  scrollContent: { padding: 20, paddingBottom: 32, gap: 16 },
  eyebrow: { fontSize: 12, fontWeight: '800', letterSpacing: 1.6 },
  title: { fontSize: 26, fontWeight: '800', marginTop: -8 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: -6 },
  deckList: { gap: 14 },
});
