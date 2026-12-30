import { CulturalQuestion } from '@/types';

export const CULINARY_HERITAGE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'ch-1',
    topicId: 'culinary-heritage',
    question:
      'What is the communal Korean tradition of preparing and sharing large batches of kimchi before winter called?',
    options: ['Bibim', 'Kimjang', 'Hansik', 'Banchan'],
    correctIndex: 1,
    culturalInsight:
      'Kimjang strengthens neighborhood and family bonds and was inscribed on UNESCO’s Intangible Cultural Heritage list in 2013.',
    region: 'East Asia',
  },
  {
    id: 'ch-2',
    topicId: 'culinary-heritage',
    question:
      'Which Ethiopian and Eritrean spongy sourdough flatbread is traditionally made from teff flour and serves as both plate and utensil?',
    options: ['Injera', 'Lavash', 'Arepas', 'Chapati'],
    correctIndex: 0,
    culturalInsight:
      'Sharing stews from a single communal platter of injera symbolizes friendship, loyalty, and community.',
    region: 'East Africa',
  },
  {
    id: 'ch-3',
    topicId: 'culinary-heritage',
    question:
      'Which spice, harvested from the stigmas of Crocus sativus flowers, has been central to Persian, Kashmiri, and Spanish cuisines for millennia?',
    options: ['Cardamom', 'Turmeric', 'Saffron', 'Sumac'],
    correctIndex: 2,
    culturalInsight:
      'It takes roughly 150,000 hand-picked crocus flowers to produce a single kilogram of saffron.',
    region: 'Eurasia',
  },
];
