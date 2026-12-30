import { LearningTopic } from '@/types';

export const FESTIVALS_ART_HISTORY_TOPICS: readonly LearningTopic[] = [
  {
    id: 'loy-krathong-lanterns',
    categoryId: 'festivals-celebrations',
    title: 'Loy Krathong & Lantern Festivals',
    introduction:
      'Across Asia, lantern and water festivals bring communities together under the night sky to express gratitude and hope.',
    importantFacts: [
      'Loy Krathong is celebrated in Thailand on the full moon of the 12th lunar month.',
      'People craft small floating baskets (krathongs) from banana tree trunks, leaves, and flowers.',
      'In northern Thailand, the sky lantern festival Yi Peng fills the night with glowing paper lanterns.',
    ],
    examples: [
      'Placing a candle and incense stick inside a folded banana-leaf basket.',
      'Releasing a krathong onto a river to symbolize letting go of past worries.',
    ],
    interestingInfo:
      'Today many communities make krathongs out of bread or ice so fish can eat them or they melt cleanly without polluting rivers!',
    detailedExplanation:
      'Water has always been essential for farming and daily life. Loy Krathong gives families a peaceful evening to thank rivers for providing food and transport, while wishing for a bright year ahead.',
    relatedTopicIds: ['dia-de-los-muertos', 'pongal-kolam-traditions'],
  },
  {
    id: 'dia-de-los-muertos',
    categoryId: 'festivals-celebrations',
    title: 'Día de los Muertos in Mexico',
    introduction:
      'Día de los Muertos (Day of the Dead) is a colorful, joyful Mexican holiday that remembers and honors loved ones who have passed away.',
    importantFacts: [
      'Celebrated every November 1 and 2, it blends Indigenous Mesoamerican traditions with later customs.',
      'Families build home altars (ofrendas) decorated with photos, candles, and favorite foods.',
      'Bright orange marigold flowers (cempasúchil) are believed to guide spirits home with their scent and color.',
    ],
    examples: [
      'Cutting intricate tissue-paper banners called papel picado.',
      'Baking sweet round bread called pan de muerto to share with family.',
    ],
    interestingInfo:
      'UNESCO recognized Día de los Muertos as Intangible Cultural Heritage because it turns remembrance into an uplifting celebration of life!',
    detailedExplanation:
      'Rather than being a scary or sad occasion, Día de los Muertos teaches that loved ones live on in our memories and stories. Families gather to laugh, share favorite recipes, and celebrate the lives of grandparents and ancestors.',
    relatedTopicIds: ['loy-krathong-lanterns', 'inca-quipu-roads'],
  },
  {
    id: 'bharatanatyam-dance',
    categoryId: 'traditional-art-dance',
    title: 'Bharatanatyam Classical Dance',
    introduction:
      'Bharatanatyam is one of India’s oldest classical dance forms, combining rhythmic footwork with expressive storytelling.',
    importantFacts: [
      'It developed in the temples and courts of Tamil Nadu over two millennia ago.',
      'The name blends Bhava (expression), Raga (melody), Tala (rhythm), and Natya (drama).',
      'Dancers use hand gestures called mudras to represent animals, rivers, emotions, and stories.',
    ],
    examples: [
      'Showing a blooming lotus flower or flowing river using just one hand gesture.',
      'Wearing ankle bells (salangai) that ring in time with the mridangam drum.',
    ],
    interestingInfo:
      'A single Bharatanatyam dancer can play multiple characters in the same story simply by changing posture and facial expression!',
    detailedExplanation:
      'Every movement in Bharatanatyam is carefully geometric, with strong stances and graceful lines. Through years of practice, dancers learn to tell ancient epics and poetry without speaking a single word—using eyes, hands, and rhythm.',
    relatedTopicIds: ['classical-indian-music', 'brihadeeswarar-temple'],
  },
  {
    id: 'batik-textile-art',
    categoryId: 'traditional-art-dance',
    title: 'Indonesian Batik Textile Art',
    introduction:
      'Batik is a centuries-old Indonesian art of decorating cloth using hot beeswax and natural dyes to create rich patterns.',
    importantFacts: [
      'Artisans draw patterns with melted wax using a spouted copper pen called a canting.',
      'When the cloth is dipped in dye, the waxed areas resist the color and stay crisp.',
      'Different Batik motifs carry special meanings for weddings, births, and community events.',
    ],
    examples: [
      'The Parang motif symbolizes strength and continuous effort like ocean waves.',
      'Wearing Batik shirts on Indonesia’s National Batik Day every October 2.',
    ],
    interestingInfo:
      'Creating a single hand-drawn Batik sarong (Batik Tulis) can take weeks or even months of patient waxing and dyeing!',
    detailedExplanation:
      'Because wax can be applied, dyed, washed off, and re-applied in layers, Batik artists build colorful designs step by step. It is both a wearable art form and a living library of Indonesian symbols.',
    relatedTopicIds: ['wabi-sabi-japan', 'angkor-petra-wonders'],
  },
  {
    id: 'indus-valley-cities',
    categoryId: 'historical-heritage',
    title: 'Indus Valley City Planning',
    introduction:
      'Over 4,500 years ago, the Indus Valley Civilization built some of the world’s cleanest and best-organized ancient cities.',
    importantFacts: [
      'Major cities like Mohenjo-daro and Harappa were built on straight north–south and east–west grids.',
      'Almost every house had its own bathroom connected to covered brick street drains.',
      'Builders used standardized baked bricks and uniform stone weights for fair trade.',
    ],
    examples: [
      'The Great Bath at Mohenjo-daro, sealed with natural tar (bitumen) to hold water.',
      'Carved steatite seals showing animals and undeciphered Indus script.',
    ],
    interestingInfo:
      'Unlike many ancient empires, archaeologists have found very few grand royal palaces or weapons in Indus cities—suggesting a society focused on trade and civic life!',
    detailedExplanation:
      'Good city planning makes life healthier for everyone. Indus engineers understood drainage, ventilation, and granary storage long before modern engineering existed, proving how advanced ancient South Asia was.',
    relatedTopicIds: ['inca-quipu-roads', 'cuneiform-early-writing'],
  },
  {
    id: 'inca-quipu-roads',
    categoryId: 'historical-heritage',
    title: 'Inca Quipu & Mountain Roads',
    introduction:
      'High in the Andes Mountains of South America, the Inca Empire connected millions of people without wheeled carts or alphabetic books.',
    importantFacts: [
      'The Inca built over 40,000 km of stone-paved roads (Qhapaq Ñan) across steep peaks and valleys.',
      'Relay runners called chasquis carried messages quickly from station to station.',
      'Specialists used knotted colored cords called Quipu to record numbers, taxes, and calendars.',
    ],
    examples: [
      'Tying knots at different heights along a cotton cord to represent ones, tens, and hundreds.',
      'Building rope suspension bridges across deep mountain canyons.',
    ],
    interestingInfo:
      'A message carried by chasqui relay runners could travel over 240 kilometers in a single day through rugged mountain terrain!',
    detailedExplanation:
      'Instead of fighting the steep Andes landscape, Inca engineers worked with it—carving stone staircases, terrace farms, and storehouses along their highway network. Quipu cords proved that human memory and math can take many creative forms.',
    relatedTopicIds: ['indus-valley-cities', 'dia-de-los-muertos'],
  },
];
