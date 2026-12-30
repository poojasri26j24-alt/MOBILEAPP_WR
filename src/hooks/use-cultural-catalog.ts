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
  const level = calculateLevel(progress.totalXp);
  const rankTitle = getRankTitle(level);

  return {
    progress,
    level,
    rankTitle,
  };
}
