import { topicRepository } from '@/database';
import {
  CulturalBadge,
  CulturalQuestion,
  CulturalSpotlight,
  CulturalTopic,
  Difficulty,
  LearningTopic,
} from '@/types';

export const culturalService = {
  getTopics(difficulty: 'All' | Difficulty = 'All'): readonly CulturalTopic[] {
    const allTopics = topicRepository.getAllTopics();
    if (difficulty === 'All') return allTopics;
    return allTopics.filter((topic) => topic.difficulty === difficulty);
  },

  getTopicById(topicId: string): CulturalTopic | undefined {
    return topicRepository.getTopicById(topicId);
  },

  getFeaturedTopic(): CulturalTopic {
    return topicRepository.getAllTopics()[0];
  },

  getQuestionsForTopic(topicId: string): readonly CulturalQuestion[] {
    return topicRepository.getQuestionsByTopicId(topicId);
  },

  getLearningTopicsByCategory(categoryId: string): readonly LearningTopic[] {
    return topicRepository.getLearningTopicsByCategory(categoryId);
  },

  getLearningTopicById(learningTopicId: string): LearningTopic | undefined {
    return topicRepository.getLearningTopicById(learningTopicId);
  },

  getRelatedLearningTopics(learningTopicId: string): readonly LearningTopic[] {
    const current = topicRepository.getLearningTopicById(learningTopicId);
    if (!current) return [];
    return current.relatedTopicIds
      .map((id) => topicRepository.getLearningTopicById(id))
      .filter((item): item is LearningTopic => Boolean(item));
  },

  getSpotlights(regionFilter = 'All'): readonly CulturalSpotlight[] {
    const all = topicRepository.getAllSpotlights();
    if (regionFilter === 'All') return all;
    if (regionFilter === 'Asia') {
      return all.filter(
        (item) =>
          item.region.includes('Japan') ||
          item.region.includes('Asia') ||
          item.region.includes('Thailand')
      );
    }
    if (regionFilter === 'Americas') {
      return all.filter((item) => item.region.includes('Peru'));
    }
    if (regionFilter === 'Craft & Trade') {
      return all.filter(
        (item) => item.eraOrType.includes('Craft') || item.eraOrType.includes('Trade')
      );
    }
    return all;
  },

  getBadges(): readonly CulturalBadge[] {
    return topicRepository.getAllBadges();
  },
};
