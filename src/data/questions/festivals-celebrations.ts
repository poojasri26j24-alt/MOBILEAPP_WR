import { CulturalQuestion } from '@/types';

export const FESTIVALS_CELEBRATIONS_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'fc-1',
    topicId: 'festivals-celebrations',
    question: 'Which festival in Thailand is famous for floating decorated baskets (krathongs) on rivers to honor water spirits?',
    options: ['Songkran', 'Loy Krathong', 'Yi Peng', 'Phi Ta Khon'],
    correctIndex: 1,
    culturalInsight: 'Loy Krathong takes place on the full moon of the 12th Thai lunar month, symbolizing letting go of misfortune.',
    region: 'Southeast Asia',
  },
  {
    id: 'fc-2',
    topicId: 'festivals-celebrations',
    question: 'In Oaxaca, Mexico, which flower guides spirits back to family altars during Día de los Muertos?',
    options: ['Hibiscus', 'Cempasúchil (Marigold)', 'Dahlia', 'Orchid'],
    correctIndex: 1,
    culturalInsight: 'Bright orange cempasúchil petals are arranged in paths because their vibrant color and scent are believed to guide souls home.',
    region: 'Latin America',
  },
  {
    id: 'fc-3',
    topicId: 'festivals-celebrations',
    question: 'Which West African festival celebrates the first harvest of yams with drumming and community feasting?',
    options: ['Homowo', 'New Yam Festival (Iri Ji)', 'Timkat', 'Gerewol'],
    correctIndex: 1,
    culturalInsight: 'Celebrated by the Igbo people of Nigeria, Iri Ji honors the Earth goddess Ala and ancestral blessings.',
    region: 'West Africa',
  },
];
