import { CulturalQuestion } from '@/types';

export const FAMOUS_PERSONALITIES_QUESTIONS: readonly CulturalQuestion[] = [
  {
    id: 'fp-1',
    topicId: 'famous-personalities',
    question: 'Which Indian physicist won the 1930 Nobel Prize for discovering how light scatters when passing through a transparent medium?',
    options: ['Homi J. Bhabha', 'C. V. Raman', 'Satyendra Nath Bose', 'Vikram Sarabhai'],
    correctIndex: 1,
    culturalInsight: 'Sir C. V. Raman’s discovery—the Raman Effect—is celebrated every February 28 as National Science Day in India.',
    region: 'India',
  },
  {
    id: 'fp-2',
    topicId: 'famous-personalities',
    question: 'Which revered Tamil poet and freedom fighter wrote "Panchali Sabatham" and championed women’s empowerment and modern Tamil verse?',
    options: ['Bharathidasan', 'Subramania Bharati', 'Avvaiyar', 'Kambar'],
    correctIndex: 1,
    culturalInsight: 'Known as Mahakavi Bharatiyar, his fiery, accessible poetry inspired both social reform and India’s independence movement.',
    region: 'Tamil Nadu',
  },
  {
    id: 'fp-3',
    topicId: 'famous-personalities',
    question: 'Which mathematician from Erode made extraordinary contributions to number theory, infinite series, and continued fractions?',
    options: ['Aryabhata', 'Srinivasa Ramanujan', 'Brahmagupta', 'Bhaskara II'],
    correctIndex: 1,
    culturalInsight: 'Srinivasa Ramanujan’s notebooks continue to inspire modern research in partition theory and modular forms.',
    region: 'India',
  },
];
