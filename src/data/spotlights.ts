import { CulturalSpotlight } from '@/types';

export const CULTURAL_SPOTLIGHTS: readonly CulturalSpotlight[] = [
  {
    id: 'spot-1',
    title: 'Brihadeeswarar Temple',
    region: 'Tamil Nadu, India',
    eraOrType: 'Architecture',
    summary:
      'Built by Raja Raja Chola I in 1010 CE, this UNESCO World Heritage temple showcases interlocking granite craftsmanship.',
    topicId: 'monuments-architecture',
    accentColor: '#0284C7',
  },
  {
    id: 'spot-2',
    title: 'Thirukkural & Sangam Verse',
    region: 'Tamil Nadu, India',
    eraOrType: 'Literature',
    summary:
      'Composed in crisp two-line couplets, Thirukkural distills timeless ethics on virtue, governance, and compassion.',
    topicId: 'tamil-culture',
    accentColor: '#B45309',
  },
  {
    id: 'spot-3',
    title: 'The Silk Road Spice Exchange',
    region: 'Central & South Asia',
    eraOrType: 'Craft & Trade',
    summary:
      'Caravan routes carried saffron, cardamom, paper-making, and musical instruments across continents for over 1,500 years.',
    topicId: 'food-traditions',
    accentColor: '#059669',
  },
  {
    id: 'spot-4',
    title: 'Loy Krathong Lanterns',
    region: 'Thailand',
    eraOrType: 'Festival',
    summary:
      'Candlelit banana-leaf vessels drift down rivers under the November full moon in gratitude to the water goddess.',
    topicId: 'festivals-celebrations',
    accentColor: '#D97706',
  },
];
