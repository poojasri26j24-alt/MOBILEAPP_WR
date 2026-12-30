import {
  CULTURAL_BADGES,
  CULTURAL_SPOTLIGHTS,
  CULTURAL_TOPICS,
  LEARNING_TOPICS,
  LEARNING_TOPICS_BY_ID,
  QUESTIONS_BY_TOPIC,
} from '@/data';
import {
  CulturalBadge,
  CulturalQuestion,
  CulturalSpotlight,
  CulturalTopic,
  LearningTopic,
} from '@/types';

export const topicRepository = {
  getAllTopics(): readonly CulturalTopic[] {
    return CULTURAL_TOPICS;
  },

  getTopicById(topicId: string): CulturalTopic | undefined {
    return CULTURAL_TOPICS.find((topic) => topic.id === topicId);
  },

  getQuestionsByTopicId(topicId: string): readonly CulturalQuestion[] {
    return QUESTIONS_BY_TOPIC[topicId] ?? [];
  },

  getAllLearningTopics(): readonly LearningTopic[] {
    return LEARNING_TOPICS;
  },

  getLearningTopicsByCategory(categoryId: string): readonly LearningTopic[] {
    return LEARNING_TOPICS.filter((topic) => topic.categoryId === categoryId);
  },

  getLearningTopicById(learningTopicId: string): LearningTopic | undefined {
    return LEARNING_TOPICS_BY_ID[learningTopicId];
  },

  getAllSpotlights(): readonly CulturalSpotlight[] {
    return CULTURAL_SPOTLIGHTS;
  },

  getAllBadges(): readonly CulturalBadge[] {
    return CULTURAL_BADGES;
  },
};
