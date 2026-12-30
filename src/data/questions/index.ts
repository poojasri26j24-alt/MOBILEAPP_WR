import { CulturalQuestion } from '@/types';

import { ANCIENT_CIVILIZATIONS_QUESTIONS } from './ancient-civilizations';
import { ARTS_MUSIC_QUESTIONS } from './arts-music';
import { CULINARY_HERITAGE_QUESTIONS } from './culinary-heritage';
import { WORLD_FESTIVALS_QUESTIONS } from './world-festivals';

/**
 * Scalable question registry keyed by topicId.
 * Add new topic question files here to scale to hundreds of topics.
 */
export const QUESTIONS_BY_TOPIC: Record<string, readonly CulturalQuestion[]> = {
  'world-festivals': WORLD_FESTIVALS_QUESTIONS,
  'ancient-civilizations': ANCIENT_CIVILIZATIONS_QUESTIONS,
  'culinary-heritage': CULINARY_HERITAGE_QUESTIONS,
  'arts-music': ARTS_MUSIC_QUESTIONS,
};
