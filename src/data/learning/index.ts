import { LearningTopic } from '@/types';

import { FESTIVALS_ART_HISTORY_TOPICS } from './festivals-art-history';
import { FOOD_MONUMENTS_LANG_PEOPLE_TOPICS } from './food-monuments-lang-people';
import { INDIAN_TAMIL_WORLD_TOPICS } from './indian-tamil-world';

/**
 * Expandable registry of educational learning topics.
 * Add new topic modules here without touching UI components.
 */
export const LEARNING_TOPICS: readonly LearningTopic[] = [
  ...INDIAN_TAMIL_WORLD_TOPICS,
  ...FESTIVALS_ART_HISTORY_TOPICS,
  ...FOOD_MONUMENTS_LANG_PEOPLE_TOPICS,
];

export const LEARNING_TOPICS_BY_ID: Record<string, LearningTopic> = Object.fromEntries(
  LEARNING_TOPICS.map((topic) => [topic.id, topic])
);
