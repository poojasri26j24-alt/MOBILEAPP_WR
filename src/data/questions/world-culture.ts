import { CulturalQuestion } from '@/types';

export const WORLD_CULTURE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'wc-1',
    topicId: 'world-culture',
    question: 'In Japanese aesthetics, what philosophy finds beauty in imperfection, impermanence, and simplicity?',
    options: ['Ikigai', 'Wabi-Sabi', 'Omotenashi', 'Bushido'],
    correctIndex: 1,
    culturalInsight: 'Wabi-Sabi inspires pottery, tea ceremonies, and architecture by honoring natural aging and authentic craftsmanship.',
    region: 'East Asia',
  },
  {
    id: 'wc-2',
    topicId: 'world-culture',
    question: 'Which Southern African philosophy is often summarized as "I am because we are"?',
    options: ['Ubuntu', 'Harambee', 'Sankofa', 'Ujamaa'],
    correctIndex: 0,
    culturalInsight: 'Ubuntu emphasizes interconnectedness, compassion, and shared humanity across communities.',
    region: 'Southern Africa',
  },
  {
    id: 'wc-3',
    topicId: 'world-culture',
    question: 'What is the traditional Scandinavian concept of cozy togetherness and everyday contentment called in Denmark?',
    options: ['Lagom', 'Hygge', 'Fika', 'Sisu'],
    correctIndex: 1,
    culturalInsight: 'Hygge celebrates warm lighting, unhurried conversations, and comfort with family and friends.',
    region: 'Northern Europe',
  },
];
