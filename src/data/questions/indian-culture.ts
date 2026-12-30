import { CulturalQuestion } from '@/types';

export const INDIAN_CULTURE_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'ic-1',
    topicId: 'indian-culture',
    question: 'Which classical Indian philosophical text is structured as a dialogue between Arjuna and Krishna on duty and righteousness?',
    options: ['Arthashastra', 'Bhagavad Gita', 'Rigveda', 'Panchatantra'],
    correctIndex: 1,
    culturalInsight: 'The Bhagavad Gita, part of the epic Mahabharata, explores dharma (duty), karma, and spiritual wisdom.',
    region: 'India',
  },
  {
    id: 'ic-2',
    topicId: 'indian-culture',
    question: 'What traditional Indian floor art is created during celebrations using colored rice flour, sand, or flower petals?',
    options: ['Madhubani', 'Rangoli', 'Warli', 'Kalamkari'],
    correctIndex: 1,
    culturalInsight: 'Known as Rangoli in North India, Kolam in Tamil Nadu, and Alpana in Bengal, these geometric motifs welcome prosperity.',
    region: 'India',
  },
  {
    id: 'ic-3',
    topicId: 'indian-culture',
    question: 'Which ancient Indian system of medicine emphasizes balance among the three doshas—Vata, Pitta, and Kapha?',
    options: ['Unani', 'Siddha', 'Ayurveda', 'Yoga'],
    correctIndex: 2,
    culturalInsight: 'Ayurveda ("science of life") has been practiced for over 3,000 years, focusing on holistic wellness and herbal remedies.',
    region: 'India',
  },
];
