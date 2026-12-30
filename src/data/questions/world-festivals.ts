import { CulturalQuestion } from '@/types';

export const WORLD_FESTIVALS_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'wf-1',
    topicId: 'world-festivals',
    question:
      'Which festival in Thailand is famous for floating decorated baskets (krathongs) on rivers to pay respect to water spirits?',
    options: ['Songkran', 'Loy Krathong', 'Yi Peng', 'Phi Ta Khon'],
    correctIndex: 1,
    culturalInsight:
      'Loy Krathong takes place on the full moon of the 12th Thai lunar month, symbolizing letting go of misfortune and welcoming fresh beginnings.',
    region: 'Southeast Asia',
  },
  {
    id: 'wf-2',
    topicId: 'world-festivals',
    question:
      'In Oaxaca, Mexico, what flower is traditionally used to guide spirits back to family altars during Día de los Muertos?',
    options: ['Hibiscus', 'Cempasúchil (Marigold)', 'Dahlia', 'Orchid'],
    correctIndex: 1,
    culturalInsight:
      'Known as the "flower of the dead," bright orange cempasúchil petals are arranged in paths because their vibrant color and scent are believed to guide souls home.',
    region: 'Latin America',
  },
  {
    id: 'wf-3',
    topicId: 'world-festivals',
    question: 'What does the Japanese tradition of "Oshōgatsu" celebrate?',
    options: ['Cherry blossom viewing', 'Autumn moon harvest', 'New Year', 'Summer solstice'],
    correctIndex: 2,
    culturalInsight:
      'Oshōgatsu is Japan’s most important holiday, marked by temple bells ringing 108 times (Joya no Kane) and eating osechi-ryōri for good fortune.',
    region: 'East Asia',
  },
  {
    id: 'wf-4',
    topicId: 'world-festivals',
    question:
      'Which West African festival celebrates the first harvest of yams with drumming, storytelling, and community feasting?',
    options: ['Homowo', 'New Yam Festival (Iri Ji)', 'Timkat', 'Gerewol'],
    correctIndex: 1,
    culturalInsight:
      'Celebrated prominently by the Igbo people of Nigeria, Iri Ji honors the Earth goddess Ala and ancestral blessings before the new yam crop is eaten.',
    region: 'West Africa',
  },
];
