import { CulturalQuestion } from '@/types';

export const HISTORICAL_HERITAGE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'hh-1',
    topicId: 'historical-heritage',
    question: 'What knotted-cord system did the Inca Empire use to record census data, tribute, and historical accounts?',
    options: ['Quipu', 'Cuneiform', 'Hieratic', 'Runes'],
    correctIndex: 0,
    culturalInsight: 'Quipu used dyed cotton or camelid fiber cords with intricate knot positions to encode decimal numbers and records.',
    region: 'Andes',
  },
  {
    id: 'hh-2',
    topicId: 'historical-heritage',
    question: 'Which Indus Valley site is renowned for its grid-planned streets and the "Great Bath"?',
    options: ['Mohenjo-daro', 'Taxila', 'Hampi', 'Nalanda'],
    correctIndex: 0,
    culturalInsight: 'Built around 2500 BCE, Mohenjo-daro featured covered brick drainage systems and standardized weights.',
    region: 'South Asia',
  },
  {
    id: 'hh-3',
    topicId: 'historical-heritage',
    question: 'In ancient Nubia (modern Sudan), which kingdom built more pyramids than Egypt?',
    options: ['Kingdom of Aksum', 'Kingdom of Kush', 'Carthage', 'Songhai'],
    correctIndex: 1,
    culturalInsight: 'The Kushite royal cemeteries at Meroë and El-Kurru contain over 200 steep-sided sandstone pyramids.',
    region: 'Northeast Africa',
  },
];
