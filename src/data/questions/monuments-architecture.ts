import { CulturalQuestion } from '@/types';

export const MONUMENTS_ARCHITECTURE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'ma-1',
    topicId: 'monuments-architecture',
    question: 'Which 11th-century Chola temple in Thanjavur is famous for its 66-meter granite vimana tower and shadow-less noon illusion?',
    options: ['Meenakshi Temple', 'Brihadeeswarar Temple', 'Shore Temple', 'Airavatesvara Temple'],
    correctIndex: 1,
    culturalInsight: 'Built by Raja Raja Chola I in 1010 CE, Brihadeeswarar Temple is a UNESCO World Heritage marvel of Dravidian architecture.',
    region: 'Tamil Nadu',
  },
  {
    id: 'ma-2',
    topicId: 'monuments-architecture',
    question: 'The ancient city of Petra, carved into rose-red sandstone cliffs, was the capital of which civilization?',
    options: ['Phoenicians', 'Nabataeans', 'Assyrians', 'Hittites'],
    correctIndex: 1,
    culturalInsight: 'The Nabataeans engineered sophisticated cisterns and conduits in the desert, turning Petra into a thriving caravan crossroads.',
    region: 'Middle East',
  },
  {
    id: 'ma-3',
    topicId: 'monuments-architecture',
    question: 'Which Cambodian temple complex is the largest religious monument in the world?',
    options: ['Bagan', 'Borobudur', 'Angkor Wat', 'Prambanan'],
    correctIndex: 2,
    culturalInsight: 'Constructed in the early 12th century, Angkor Wat symbolizes Mount Meru with its five lotus-bud towers.',
    region: 'Southeast Asia',
  },
];
