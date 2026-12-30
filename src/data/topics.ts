import { CulturalTopic } from '@/types';

export const CULTURAL_TOPICS: readonly CulturalTopic[] = [
  {
    id: 'world-festivals',
    title: 'Festivals & Rituals',
    subtitle: 'Celebrations of light, harvest & renewal',
    region: 'Global',
    icon: 'sparkles',
    gradient: ['#D97706', '#EA580C'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 120,
    factHighlight:
      'Over 40 countries celebrate lunar or solar harvest festivals with lantern and fire traditions.',
    questionCount: 4,
  },
  {
    id: 'ancient-civilizations',
    title: 'Ancient Civilizations',
    subtitle: 'Wonders, architecture & lost empires',
    region: 'Mediterranean & Americas',
    icon: 'compass',
    gradient: ['#312E81', '#4F46E5'],
    difficulty: 'Scholar',
    estimatedMinutes: 4,
    xpReward: 160,
    factHighlight:
      'The Inca empire connected over 40,000 km of mountain roads without using wheeled vehicles.',
    questionCount: 4,
  },
  {
    id: 'culinary-heritage',
    title: 'Culinary Heritage',
    subtitle: 'UNESCO-recognized dishes & spice routes',
    region: 'Global',
    icon: 'restaurant',
    gradient: ['#059669', '#0D9488'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 130,
    factHighlight:
      'UNESCO recognizes traditional foodways—from Neapolitan pizza-making to Korean Kimjang—as Intangible Cultural Heritage.',
    questionCount: 3,
  },
  {
    id: 'arts-music',
    title: 'Traditional Arts & Music',
    subtitle: 'Textiles, instruments & oral storytelling',
    region: 'Global',
    icon: 'musical-notes',
    gradient: ['#9333EA', '#C026D3'],
    difficulty: 'Master',
    estimatedMinutes: 4,
    xpReward: 180,
    factHighlight:
      'Gamelan orchestras in Indonesia are tuned uniquely to each ensemble, giving every village set its own voice.',
    questionCount: 3,
  },
];
