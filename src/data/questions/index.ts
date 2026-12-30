import { CulturalQuestion } from '@/types';

import { FAMOUS_PERSONALITIES_QUESTIONS } from './famous-personalities';
import { FESTIVALS_CELEBRATIONS_QUESTIONS } from './festivals-celebrations';
import { FOOD_TRADITIONS_QUESTIONS } from './food-traditions';
import { HISTORICAL_HERITAGE_QUESTIONS } from './historical-heritage';
import { INDIAN_CULTURE_QUESTIONS } from './indian-culture';
import { LANGUAGES_LITERATURE_QUESTIONS } from './languages-literature';
import { MONUMENTS_ARCHITECTURE_QUESTIONS } from './monuments-architecture';
import { TAMIL_CULTURE_QUESTIONS } from './tamil-culture';
import { TRADITIONAL_ART_DANCE_QUESTIONS } from './traditional-art-dance';
import { WORLD_CULTURE_QUESTIONS } from './world-culture';

/**
 * Expandable question registry keyed by category/topicId.
 * To add a new category, create a question file and register its topicId here.
 */
export const QUESTIONS_BY_TOPIC: Record<string, readonly CulturalQuestion[]> = {
  'indian-culture': INDIAN_CULTURE_QUESTIONS,
  'tamil-culture': TAMIL_CULTURE_QUESTIONS,
  'world-culture': WORLD_CULTURE_QUESTIONS,
  'festivals-celebrations': FESTIVALS_CELEBRATIONS_QUESTIONS,
  'traditional-art-dance': TRADITIONAL_ART_DANCE_QUESTIONS,
  'historical-heritage': HISTORICAL_HERITAGE_QUESTIONS,
  'food-traditions': FOOD_TRADITIONS_QUESTIONS,
  'monuments-architecture': MONUMENTS_ARCHITECTURE_QUESTIONS,
  'languages-literature': LANGUAGES_LITERATURE_QUESTIONS,
  'famous-personalities': FAMOUS_PERSONALITIES_QUESTIONS,
};
