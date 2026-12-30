import { CulturalQuestion } from '@/types';

export const ANCIENT_CIVILIZATIONS_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'ac-1',
    topicId: 'ancient-civilizations',
    question:
      'What knotted-cord system did the Inca Empire use to record census data, tribute, and historical accounts?',
    options: ['Quipu', 'Cuneiform', 'Hieratic', 'Runes'],
    correctIndex: 0,
    culturalInsight:
      'Quipu (khipu) used dyed cotton or camelid fiber cords with intricate knot positions to encode decimal numbers and narrative records.',
    region: 'Andes',
  },
  {
    id: 'ac-2',
    topicId: 'ancient-civilizations',
    question:
      'The ancient city of Petra, carved directly into rose-red sandstone cliffs, was the capital of which civilization?',
    options: ['Phoenicians', 'Nabataeans', 'Assyrians', 'Hittites'],
    correctIndex: 1,
    culturalInsight:
      'The Nabataeans engineered sophisticated cisterns and conduits in the desert, turning Petra into a thriving caravan crossroads.',
    region: 'Middle East',
  },
  {
    id: 'ac-3',
    topicId: 'ancient-civilizations',
    question:
      'Which Indus Valley site is renowned for its advanced grid-planned streets and the "Great Bath"?',
    options: ['Mohenjo-daro', 'Taxila', 'Hampi', 'Nalanda'],
    correctIndex: 0,
    culturalInsight:
      'Built around 2500 BCE, Mohenjo-daro featured covered brick drainage systems and standardized weights across the region.',
    region: 'South Asia',
  },
  {
    id: 'ac-4',
    topicId: 'ancient-civilizations',
    question: 'In ancient Nubia (modern Sudan), which kingdom built more pyramids than Egypt?',
    options: ['Kingdom of Aksum', 'Kingdom of Kush', 'Carthage', 'Songhai'],
    correctIndex: 1,
    culturalInsight:
      'The Kushite royal cemeteries at Meroë and El-Kurru contain over 200 steep-sided sandstone pyramids.',
    region: 'Northeast Africa',
  },
];
