import { useMemo } from 'react';

import { culturalService } from '@/services';
import { useProgressStore } from '@/stores';
import { Difficulty } from '@/types';
import { calculateLevel, getRankTitle } from '@/utils/quiz-helpers';

export function useCulturalCatalog(difficulty: 'All' | Difficulty = 'All', regionFilter = 'All') {
  const topics = useMemo(() => culturalService.getTopics(difficulty), [difficulty]);
  const spotlights = useMemo(() => culturalService.getSpotlights(regionFilter), [regionFilter]);
  const badges = useMemo(() => culturalService.getBadges(), []);
  const featuredTopic = useMemo(() => culturalService.getFeaturedTopic(), []);

  return {
    topics,
    spotlights,
    badges,
    featuredTopic,
  };
}

export function useLearnerSummary() {
  const progress = useProgressStore();
  const allTopics = useMemo(() => culturalService.getTopics('All'), []);
  const level = calculateLevel(progress.totalXp);
  const rankTitle = getRankTitle(level);

  const completedTopicsCount = Object.keys(progress.topicProgress).length;
  const totalTopicsCount = allTopics.length;

  const overallMasteryPct = useMemo(() => {
    if (allTopics.length === 0) return 0;
    const sumPct = allTopics.reduce((acc, topic) => {
      const record = progress.topicProgress[topic.id];
      if (!record || record.totalQuestions <= 0) return acc;
      return acc + (record.bestScore / record.totalQuestions) * 100;
    }, 0);
    return Math.round(sumPct / allTopics.length);
  }, [allTopics, progress.topicProgress]);

  const dailyGoalPct =
    progress.dailyGoalXp > 0
      ? Math.min(100, Math.round((progress.dailyXpEarned / progress.dailyGoalXp) * 100))
      : 0;

  const continueTopic = useMemo(() => {
    if (progress.lastTopicId) {
      return culturalService.getTopicById(progress.lastTopicId) ?? allTopics[0];
    }
    return allTopics[0];
  }, [progress.lastTopicId, allTopics]);

  const recommendedTopics = useMemo(() => {
    const sorted = [...allTopics].sort((a, b) => {
      const aRec = progress.topicProgress[a.id];
      const bRec = progress.topicProgress[b.id];
      const aRatio = aRec ? aRec.bestScore / Math.max(aRec.totalQuestions, 1) : 0;
      const bRatio = bRec ? bRec.bestScore / Math.max(bRec.totalQuestions, 1) : 0;
      return aRatio - bRatio;
    });
    return sorted.slice(0, 2);
  }, [allTopics, progress.topicProgress]);

  return {
    progress,
    level,
    rankTitle,
    completedTopicsCount,
    totalTopicsCount,
    overallMasteryPct,
    dailyGoalPct,
    continueTopic,
    recommendedTopics,
  };
}
