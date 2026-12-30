import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';
import { CulturalTopic } from '@/types';
import { formatMinutes } from '@/utils/quiz-helpers';
import { CulturalIllustration } from './cultural-illustration';

interface TopicCardProps {
  topic: CulturalTopic;
  variant?: 'grid' | 'list';
  onPress: (topicId: string) => void;
}

export function TopicCard({ topic, variant = 'list', onPress }: TopicCardProps) {
  const { palette } = useThemePalette();

  if (variant === 'grid') {
    return (
      <Pressable
        onPress={() => onPress(topic.id)}
        style={({ pressed }) => [
          styles.gridCard,
          { backgroundColor: palette.surface, borderColor: palette.border },
          pressed && styles.pressed,
        ]}>
        <CulturalIllustration variant={topic.id} size={48} />
        <Text style={[Typography.h3, styles.gridTitle, { color: palette.text }]} numberOfLines={2}>
          {topic.title}
        </Text>
        <Text style={[styles.gridDesc, { color: palette.textSecondary }]} numberOfLines={2}>
          {topic.subtitle}
        </Text>
        <Text style={[Typography.caption, { color: palette.primary }]}>
          {topic.questionCount} Qs • {topic.difficulty}
        </Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={() => onPress(topic.id)}
      style={({ pressed }) => [
        styles.listCard,
        { backgroundColor: palette.surface, borderColor: palette.border },
        pressed && styles.pressed,
      ]}>
      <CulturalIllustration variant={topic.id} size={60} />

      <View style={styles.listInfo}>
        <View style={styles.listHeaderRow}>
          <Text style={[Typography.h3, styles.listTitle, { color: palette.text }]}>{topic.title}</Text>
          <View style={[styles.levelBadge, { backgroundColor: palette.surfaceMuted }]}>
            <Text style={[styles.levelText, { color: palette.primary }]}>{topic.difficulty}</Text>
          </View>
        </View>

        <Text style={[styles.listSubtitle, { color: palette.textSecondary }]} numberOfLines={2}>
          {topic.subtitle}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="help-circle-outline" size={14} color={palette.textMuted} />
            <Text style={[styles.metaText, { color: palette.textMuted }]}>
              {topic.questionCount} Questions
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color={palette.textMuted} />
            <Text style={[styles.metaText, { color: palette.textMuted }]}>
              {formatMinutes(topic.estimatedMinutes)}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={14} color={palette.accent} />
            <Text style={[styles.metaText, { color: palette.accent, fontWeight: '700' }]}>
              +{topic.xpReward} XP
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gridCard: {
    width: '48%',
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  gridTitle: {
    marginTop: Spacing.xs,
  },
  gridDesc: {
    fontSize: 12,
    lineHeight: 17,
  },
  listCard: {
    flexDirection: 'row',
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.md,
    alignItems: 'center',
  },
  listInfo: {
    flex: 1,
    gap: 5,
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  listTitle: {
    flex: 1,
  },
  levelBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  levelText: {
    fontSize: 11,
    fontWeight: '700',
  },
  listSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: 2,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
  },
  pressed: {
    opacity: 0.88,
  },
});
