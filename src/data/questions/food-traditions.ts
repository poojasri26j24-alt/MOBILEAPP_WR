import { CulturalQuestion } from '@/types';

export const FOOD_TRADITIONS_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'ft-1',
    topicId: 'food-traditions',
    question: 'What is the communal Korean tradition of preparing and sharing large batches of kimchi before winter called?',
    options: ['Bibim', 'Kimjang', 'Hansik', 'Banchan'],
    correctIndex: 1,
    culturalInsight: 'Kimjang strengthens neighborhood and family bonds and was inscribed on UNESCO’s Intangible Cultural Heritage list in 2013.',
    region: 'East Asia',
  },
  {
    id: 'ft-2',
    topicId: 'food-traditions',
    question: 'Which Ethiopian and Eritrean spongy sourdough flatbread is made from teff flour and serves as both plate and utensil?',
    options: ['Injera', 'Lavash', 'Arepas', 'Chapati'],
    correctIndex: 0,
    culturalInsight: 'Sharing stews from a single communal platter of injera symbolizes friendship, loyalty, and community.',
    region: 'East Africa',
  },
  {
    id: 'ft-3',
    topicId: 'food-traditions',
    question: 'In South India, what natural leaf is traditionally used as a biodegradable dining plate for festive feasts?',
    options: ['Lotus leaf', 'Banana leaf', 'Palm frond', 'Teak leaf'],
    correctIndex: 1,
    culturalInsight: 'Serving hot dishes on a fresh banana leaf imparts a subtle aroma and reflects eco-friendly hospitality.',
    region: 'South India',
  },
];
