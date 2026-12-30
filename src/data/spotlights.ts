import { CulturalSpotlight } from '@/types';

export const CULTURAL_SPOTLIGHTS: readonly CulturalSpotlight[] = [
  {
    id: 'spot-1',
    title: 'Kintsugi & Wabi-Sabi',
    region: 'Japan',
    eraOrType: 'Traditional Craft',
    summary:
      'Repairing ceramics with gold lacquer celebrates scars as part of an object’s story rather than something to disguise.',
    topicId: 'arts-music',
    accentColor: '#9333EA',
  },
  {
    id: 'spot-2',
    title: 'The Silk Road Spice Exchange',
    region: 'Central & South Asia',
    eraOrType: 'Trade & Cuisine',
    summary:
      'Caravan routes carried saffron, cardamom, paper-making, and musical instruments across continents for over 1,500 years.',
    topicId: 'culinary-heritage',
    accentColor: '#059669',
  },
  {
    id: 'spot-3',
    title: 'Quipu Knotted Records',
    region: 'Andes, Peru',
    eraOrType: 'Ancient Knowledge',
    summary:
      'Before alphabetic writing in the Andes, Inca specialists encoded taxes, calendars, and stories in dyed knotted cords.',
    topicId: 'ancient-civilizations',
    accentColor: '#312E81',
  },
  {
    id: 'spot-4',
    title: 'Loy Krathong Lanterns',
    region: 'Thailand',
    eraOrType: 'Living Festival',
    summary:
      'Candlelit banana-leaf vessels drift down rivers under the November full moon in gratitude to the water goddess.',
    topicId: 'world-festivals',
    accentColor: '#D97706',
  },
];
