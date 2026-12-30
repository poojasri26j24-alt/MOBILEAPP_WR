import { CulturalQuestion } from '@/types';

export const TRADITIONAL_ART_DANCE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'tad-1',
    topicId: 'traditional-art-dance',
    question: 'Which classical dance form originated in the temples of Tamil Nadu and is known for expressive abhinaya and mudras?',
    options: ['Kathak', 'Bharatanatyam', 'Manipuri', 'Odissi'],
    correctIndex: 1,
    culturalInsight: 'Bharatanatyam blends bhava (expression), raga (melody), tala (rhythm), and natya (drama).',
    region: 'South India',
  },
  {
    id: 'tad-2',
    topicId: 'traditional-art-dance',
    question: 'Which traditional Indonesian textile technique uses hot beeswax resist-dyeing to create symbolic motifs?',
    options: ['Ikat', 'Batik', 'Shibori', 'Kente'],
    correctIndex: 1,
    culturalInsight: 'Indonesian Batik patterns carry philosophical meanings and are worn at milestones from birth to marriage.',
    region: 'Southeast Asia',
  },
  {
    id: 'tad-3',
    topicId: 'traditional-art-dance',
    question: 'In West African Mande societies, what is a traditional traveling poet, musician, and oral historian called?',
    options: ['Griot (Jeli)', 'Skald', 'Troubadour', 'Rhapsode'],
    correctIndex: 0,
    culturalInsight: 'Griots preserve centuries of genealogies, proverbs, and history through song, often accompanied by the 21-string kora.',
    region: 'West Africa',
  },
];
