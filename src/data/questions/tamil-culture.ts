import { CulturalQuestion } from '@/types';

export const TAMIL_CULTURE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'tc-1',
    topicId: 'tamil-culture',
    question: 'Which classic Tamil work of 1,330 couplets by Thiruvalluvar is celebrated for its universal ethics on virtue, wealth, and love?',
    options: ['Silappatikaram', 'Thirukkural', 'Tolkappiyam', 'Manimekalai'],
    correctIndex: 1,
    culturalInsight: 'Thirukkural is one of the most widely translated works of Tamil literature, organized into 133 chapters of 10 kurals each.',
    region: 'Tamil Nadu',
  },
  {
    id: 'tc-2',
    topicId: 'tamil-culture',
    question: 'Which four-day Tamil harvest festival thanks the Sun God, nature, and farm animals for an abundant crop?',
    options: ['Karthigai Deepam', 'Pongal', 'Thaipusam', 'Aadi Perukku'],
    correctIndex: 1,
    culturalInsight: 'During Thai Pongal, families boil freshly harvested rice with milk and jaggery in an earthen pot until it overflows, shouting "Pongalo Pongal!"',
    region: 'Tamil Nadu',
  },
  {
    id: 'tc-3',
    topicId: 'tamil-culture',
    question: 'What is the traditional Tamil geometric floor-drawing art made with rice flour at dawn?',
    options: ['Kolam', 'Pattachitra', 'Phulkari', 'Mandana'],
    correctIndex: 0,
    culturalInsight: 'Drawn with rice flour, Kolam not only adorns doorsteps with mathematical symmetry but also feeds ants and small birds.',
    region: 'Tamil Nadu',
  },
];
