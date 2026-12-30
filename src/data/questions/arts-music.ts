import { CulturalQuestion } from '@/types';

export const ARTS_MUSIC_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'am-1',
    topicId: 'arts-music',
    question:
      'In West African Mande societies, what is a traditional traveling poet, musician, and oral historian called?',
    options: ['Griot (Jeli)', 'Skald', 'Troubadour', 'Rhapsode'],
    correctIndex: 0,
    culturalInsight:
      'Griots preserve centuries of royal genealogies, proverbs, and history through song, often accompanied by the 21-string kora.',
    region: 'West Africa',
  },
  {
    id: 'am-2',
    topicId: 'arts-music',
    question:
      'Which traditional Indonesian textile technique uses hot beeswax resist-dyeing to create intricate symbolic motifs?',
    options: ['Ikat', 'Batik', 'Shibori', 'Kente'],
    correctIndex: 1,
    culturalInsight:
      'Indonesian Batik patterns carry deep philosophical meanings and are worn at life milestones from birth to marriage.',
    region: 'Southeast Asia',
  },
  {
    id: 'am-3',
    topicId: 'arts-music',
    question:
      'What is the traditional Japanese art of repairing broken pottery with lacquer dusted in gold?',
    options: ['Ikebana', 'Origami', 'Kintsugi', 'Ukiyo-e'],
    correctIndex: 2,
    culturalInsight:
      'Kintsugi ("golden joinery") embodies wabi-sabi philosophy—honoring history, resilience, and imperfection rather than hiding flaws.',
    region: 'East Asia',
  },
];
