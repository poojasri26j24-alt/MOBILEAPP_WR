import {
  CULTURAL_BADGES,
  CULTURAL_SPOTLIGHTS,
  CULTURAL_TOPICS,
  QUESTIONS_BY_TOPIC,
} from '@/data';
import {
  CulturalBadge,
  CulturalQuestion,
  CulturalSpotlight,
  CulturalTopic,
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

  getAllSpotlights(): readonly CulturalSpotlight[] {
    return CULTURAL_SPOTLIGHTS;
  },

  getAllBadges(): readonly CulturalBadge[] {
    return CULTURAL_BADGES;
  },
};
