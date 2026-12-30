import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterChips, SpotlightCard } from '@/components/quizora';
import { EXPLORE_REGION_FILTERS } from '@/constants/quiz-config';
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
        <Text style={[styles.eyebrow, { color: palette.accent }]}>CULTURAL ATLAS</Text>
        <Text style={[styles.title, { color: palette.text }]}>Explore Traditions</Text>
        <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
          Dive into living heritage, ancient records, and global crafts before testing your knowledge.
        </Text>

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
              onPressQuiz={(topicId) => router.push(`/quiz/${topicId}`)}
            />
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: palette.text }]}>Did You Know?</Text>
        <View style={styles.list}>
          {topics.map((topic) => (
            <View
              key={topic.id}
              style={[styles.factRow, { backgroundColor: palette.surfaceElevated, borderColor: palette.border }]}>
              <Ionicons name="book-outline" size={20} color={palette.accent} style={{ marginTop: 2 }} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={[styles.factTopic, { color: palette.text }]}>{topic.title}</Text>
                <Text style={[styles.factDesc, { color: palette.textSecondary }]}>{topic.factHighlight}</Text>
              </View>
            </View>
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
  list: { gap: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginTop: 8 },
  factRow: { flexDirection: 'row', gap: 12, padding: 15, borderRadius: 16, borderWidth: 1 },
  factTopic: { fontSize: 14, fontWeight: '700' },
  factDesc: { fontSize: 13, lineHeight: 19 },
});
