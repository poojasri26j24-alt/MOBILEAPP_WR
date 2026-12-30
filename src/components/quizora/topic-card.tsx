import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemePalette } from '@/hooks/use-theme-palette';
import { CulturalTopic } from '@/types';
import { formatMinutes } from '@/utils/quiz-helpers';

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
        <LinearGradient
          colors={topic.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gridIconCircle}>
          <Ionicons name={topic.icon as keyof typeof Ionicons.glyphMap} size={22} color="#FFFFFF" />
        </LinearGradient>
        <Text style={[styles.gridTitle, { color: palette.text }]} numberOfLines={2}>
          {topic.title}
        </Text>
        <Text style={[styles.gridMeta, { color: palette.textSecondary }]}>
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
      <LinearGradient
        colors={topic.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.listIconBox}>
        <Ionicons name={topic.icon as keyof typeof Ionicons.glyphMap} size={26} color="#FFFFFF" />
      </LinearGradient>

      <View style={styles.listInfo}>
        <View style={styles.listHeaderRow}>
          <Text style={[styles.listTitle, { color: palette.text }]}>{topic.title}</Text>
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
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 10,
  },
  gridIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridTitle: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  gridMeta: {
    fontSize: 12,
    fontWeight: '500',
  },
  listCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 14,
    alignItems: 'center',
  },
  listIconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listInfo: {
    flex: 1,
    gap: 6,
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
  },
  levelBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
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
    gap: 12,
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
    transform: [{ scale: 0.988 }],
  },
});
