import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemePalette } from '@/hooks/use-theme-palette';
import { CulturalSpotlight } from '@/types';

interface SpotlightCardProps {
  spotlight: CulturalSpotlight;
  onPressQuiz: (topicId: string) => void;
}

export function SpotlightCard({ spotlight, onPressQuiz }: SpotlightCardProps) {
  const { palette } = useThemePalette();

  return (
    <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <View style={styles.cardTop}>
        <View style={[styles.regionBadge, { backgroundColor: `${spotlight.accentColor}1A` }]}>
          <Ionicons name="location-outline" size={13} color={spotlight.accentColor} />
          <Text style={[styles.regionText, { color: spotlight.accentColor }]}>{spotlight.region}</Text>
        </View>
        <Text style={[styles.eraText, { color: palette.textMuted }]}>{spotlight.eraOrType}</Text>
      </View>

      <Text style={[styles.cardTitle, { color: palette.text }]}>{spotlight.title}</Text>
      <Text style={[styles.cardSummary, { color: palette.textSecondary }]}>{spotlight.summary}</Text>

      <Pressable
        onPress={() => onPressQuiz(spotlight.topicId)}
        style={({ pressed }) => [
          styles.quizLinkBtn,
          { backgroundColor: palette.surfaceMuted },
          pressed && { opacity: 0.8 },
        ]}>
        <Text style={[styles.quizLinkText, { color: palette.primary }]}>Take Related Quiz</Text>
        <Ionicons name="arrow-forward" size={16} color={palette.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    gap: 10,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  regionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  regionText: {
    fontSize: 12,
    fontWeight: '700',
  },
  eraText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  cardSummary: {
    fontSize: 14,
    lineHeight: 21,
  },
  quizLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 4,
  },
  quizLinkText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
