import { CulturalQuestion } from '@/types';

export const LANGUAGES_LITERATURE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'll-1',
    topicId: 'languages-literature',
    question: 'Which ancient Tamil grammatical treatise is the earliest extant work of Tamil literature?',
    options: ['Tolkappiyam', 'Purananuru', 'Akananuru', 'Kural'],
    correctIndex: 0,
    culturalInsight: 'Tolkappiyam systematically details Tamil phonology, morphology, syntax, and poetic conventions.',
    region: 'Tamil Nadu',
  },
  {
    id: 'll-2',
    topicId: 'languages-literature',
    question: 'Which ancient Mesopotamian script used wedge-shaped marks pressed into clay tablets?',
    options: ['Linear B', 'Cuneiform', 'Hieroglyphics', 'Brahmi'],
    correctIndex: 1,
    culturalInsight: 'Developed by the Sumerians around 3200 BCE, Cuneiform recorded everything from trade receipts to the Epic of Gilgamesh.',
    region: 'Middle East',
  },
  {
    id: 'll-3',
    topicId: 'languages-literature',
    question: 'Which 11th-century Japanese noblewoman authored "The Tale of Genji," widely considered the world’s first novel?',
    options: ['Sei Shōnagon', 'Murasaki Shikibu', 'Ono no Komachi', 'Izumi Shikibu'],
    correctIndex: 1,
    culturalInsight: 'Murasaki Shikibu vividly portrayed Heian court life, poetry, and human emotion in 54 chapters.',
    region: 'East Asia',
  },
];
