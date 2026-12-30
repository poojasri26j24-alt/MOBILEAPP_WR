import { CulturalBadge } from '@/types';

export const CULTURAL_BADGES: readonly CulturalBadge[] = [
  {
    id: 'badge-1',
    title: 'First Footstep',
    description: 'Begin your cultural learning journey in QUIZORA',
    icon: 'footsteps',
  },
  {
    id: 'badge-2',
    title: 'Festival Seeker',
    description: 'Score 100% in Festivals & Rituals',
    icon: 'sparkles',
  },
  {
    id: 'badge-3',
    title: 'Silk Road Scholar',
    description: 'Complete 3 cultural quiz decks',
    icon: 'library',
    requiredCompletedTopics: 3,
  },
  {
    id: 'badge-4',
    title: 'Polymath Explorer',
    description: 'Earn 1,000 Cultural XP across all regions',
    icon: 'globe',
    requiredXp: 1000,
  },
];
