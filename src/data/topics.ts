import { CulturalTopic, Difficulty } from '@/types';
import { QUESTIONS_BY_TOPIC } from './questions';

interface CategoryDefinition {
  id: string;
  title: string;
  subtitle: string;
  region: string;
  icon: string;
  gradient: readonly [string, string];
  difficulty: Difficulty;
  estimatedMinutes: number;
  xpReward: number;
  factHighlight: string;
}

/**
 * Expandable category definitions.
 * Add new entries here and register matching questions in `src/data/questions/index.ts`.
 */
const CATEGORY_DEFINITIONS: readonly CategoryDefinition[] = [
  {
    id: 'indian-culture',
    title: 'Indian Culture',
    subtitle: 'Philosophy, classical arts & living traditions of India',
    region: 'India',
    icon: 'flame',
    gradient: ['#EA580C', '#D97706'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 120,
    factHighlight:
      'India’s diverse heritage spans over 4,500 years of philosophy, classical music, textiles, and spiritual traditions.',
  },
  {
    id: 'tamil-culture',
    title: 'Tamil Culture',
    subtitle: 'Sangam heritage, Thirukkural, Pongal & temple arts',
    region: 'Tamil Nadu',
    icon: 'sunny',
    gradient: ['#B45309', '#991B1B'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 130,
    factHighlight:
      'Tamil is one of the world’s longest-surviving classical languages with over 2,000 years of continuous literary tradition.',
  },
  {
    id: 'world-culture',
    title: 'World Culture',
    subtitle: 'Global philosophies, customs & ways of living',
    region: 'Global',
    icon: 'earth',
    gradient: ['#2563EB', '#0D9488'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 120,
    factHighlight:
      'From Japanese Wabi-Sabi to African Ubuntu, cultural philosophies shape how communities live and connect.',
  },
  {
    id: 'festivals-celebrations',
    title: 'Festivals and Celebrations',
    subtitle: 'Celebrations of light, harvest & seasonal renewal',
    region: 'Global',
    icon: 'sparkles',
    gradient: ['#F59E0B', '#E11D48'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 120,
    factHighlight:
      'Over 40 countries celebrate lunar or solar harvest festivals with lantern, music, and fire traditions.',
  },
  {
    id: 'traditional-art-dance',
    title: 'Traditional Art and Dance',
    subtitle: 'Classical dance, textiles & oral storytelling',
    region: 'Global',
    icon: 'musical-notes',
    gradient: ['#9333EA', '#DB2777'],
    difficulty: 'Scholar',
    estimatedMinutes: 4,
    xpReward: 150,
    factHighlight:
      'Classical dance and textile arts preserve regional mythology and community history across generations.',
  },
  {
    id: 'historical-heritage',
    title: 'Historical Heritage',
    subtitle: 'Ancient civilizations, records & lost empires',
    region: 'Global',
    icon: 'compass',
    gradient: ['#4338CA', '#1E1B4B'],
    difficulty: 'Scholar',
    estimatedMinutes: 4,
    xpReward: 160,
    factHighlight:
      'The Inca empire connected over 40,000 km of mountain roads and recorded data using knotted quipu cords.',
  },
  {
    id: 'food-traditions',
    title: 'Food and Traditions',
    subtitle: 'UNESCO-recognized cuisines & culinary rituals',
    region: 'Global',
    icon: 'restaurant',
    gradient: ['#10B981', '#047857'],
    difficulty: 'Explorer',
    estimatedMinutes: 3,
    xpReward: 130,
    factHighlight:
      'UNESCO recognizes traditional foodways—from Korean Kimjang to Neapolitan pizza—as Intangible Cultural Heritage.',
  },
  {
    id: 'monuments-architecture',
    title: 'Monuments and Architecture',
    subtitle: 'Temples, stone-carved cities & sacred wonders',
    region: 'Global',
    icon: 'business',
    gradient: ['#0284C7', '#3730A3'],
    difficulty: 'Scholar',
    estimatedMinutes: 4,
    xpReward: 160,
    factHighlight:
      'Thanjavur’s Brihadeeswarar Temple features an 80-ton granite capstone atop its 66-meter tower.',
  },
  {
    id: 'languages-literature',
    title: 'Languages and Literature',
    subtitle: 'Ancient scripts, epics & timeless manuscripts',
    region: 'Global',
    icon: 'book',
    gradient: ['#0D9488', '#0369A1'],
    difficulty: 'Master',
    estimatedMinutes: 4,
    xpReward: 180,
    factHighlight:
      'Ancient scripts like Cuneiform, Brahmi, and Tamil-Brahmi unlocked humanity’s earliest recorded stories.',
  },
  {
    id: 'famous-personalities',
    title: 'Famous Personalities',
    subtitle: 'Pioneers of science, poetry & cultural thought',
    region: 'India & Global',
    icon: 'ribbon',
    gradient: ['#7C3AED', '#4F46E5'],
    difficulty: 'Master',
    estimatedMinutes: 4,
    xpReward: 180,
    factHighlight:
      'Visionaries like C. V. Raman, Subramania Bharati, and Srinivasa Ramanujan shaped modern science and literature.',
  },
];

export const CULTURAL_TOPICS: readonly CulturalTopic[] = CATEGORY_DEFINITIONS.map((category) => ({
  ...category,
  questionCount: QUESTIONS_BY_TOPIC[category.id]?.length ?? 0,
}));
