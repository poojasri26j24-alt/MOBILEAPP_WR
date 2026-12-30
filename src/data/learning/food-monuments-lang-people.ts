import { LearningTopic } from '@/types';

export const FOOD_MONUMENTS_LANG_PEOPLE_TOPICS: readonly LearningTopic[] = [
  {
    id: 'korean-kimjang',
    categoryId: 'food-traditions',
    title: 'Korean Kimjang Tradition',
    introduction:
      'Kimjang is the Korean autumn tradition where families and neighbors gather to prepare and share large batches of kimchi for winter.',
    importantFacts: [
      'Kimchi is fermented vegetables—most commonly napa cabbage and radish—seasoned with garlic, ginger, and chili.',
      'Preparing kimchi in late autumn ensured nutritious vegetables lasted through cold winters.',
      'Kimjang was inscribed on UNESCO’s Intangible Cultural Heritage list in 2013.',
    ],
    examples: [
      'Sharing freshly made kimchi with elderly neighbors and relatives.',
      'Storing kimchi jars in cool underground earthenware pots called onggi.',
    ],
    interestingInfo:
      'Natural fermentation creates helpful probiotics (good bacteria) that keep kimchi fresh and healthy for months!',
    detailedExplanation:
      'Kimjang turns a big kitchen chore into a community celebration. Everyone helps wash cabbage, mix seasoning paste, and pack jars while chatting and tasting freshly boiled pork or warm rice together.',
    relatedTopicIds: ['ethiopian-injera', 'ubuntu-philosophy'],
  },
  {
    id: 'ethiopian-injera',
    categoryId: 'food-traditions',
    title: 'Ethiopian Injera & Communal Dining',
    introduction:
      'In Ethiopia and Eritrea, meals center around injera—a spongy sourdough flatbread that acts as both plate and spoon.',
    importantFacts: [
      'Injera is traditionally made from teff, a tiny, iron-rich ancient grain grown in the Ethiopian highlands.',
      'The batter is fermented for several days and cooked on a round clay griddle.',
      'Stews and spiced vegetables (wat) are placed directly on top of one large shared injera.',
    ],
    examples: [
      'Tearing a piece of injera with the right hand to scoop up lentil stew.',
      'Gursha—the affectionate custom of feeding a bite to a friend or guest.',
    ],
    interestingInfo:
      'Teff grains are so tiny that a single handful can sow an entire field—making it one of the most resilient crops in East Africa!',
    detailedExplanation:
      'Eating from a single shared platter builds trust and warmth among family and friends. Because injera soaks up all the flavorful sauces, nothing goes to waste and every meal feels like a gathering.',
    relatedTopicIds: ['korean-kimjang', 'pongal-kolam-traditions'],
  },
  {
    id: 'brihadeeswarar-temple',
    categoryId: 'monuments-architecture',
    title: 'Brihadeeswarar Temple of Thanjavur',
    introduction:
      'Completed in 1010 CE by Raja Raja Chola I, the Brihadeeswarar Temple is one of the greatest stone monuments of South India.',
    importantFacts: [
      'The main granite tower (vimana) rises about 66 meters (216 feet) high.',
      'It was constructed using interlocking granite blocks without mortar.',
      'The temple is part of the UNESCO "Great Living Chola Temples" World Heritage Site.',
    ],
    examples: [
      'The monolithic Nandi (sacred bull) statue carved from a single massive rock.',
      'Detailed Chola bronze sculptures and wall inscriptions recording temple life.',
    ],
    interestingInfo:
      'The rounded capstone at the very top weighs around 80 tons—engineers likely rolled it up a kilometers-long earthen ramp!',
    detailedExplanation:
      'Thanjavur did not even have nearby granite quarries, meaning thousands of stones were transported from miles away and fitted with astonishing precision. The temple served not only as a place of worship, but also as a center for dance, music, and community records.',
    relatedTopicIds: ['angkor-petra-wonders', 'bharatanatyam-dance'],
  },
  {
    id: 'angkor-petra-wonders',
    categoryId: 'monuments-architecture',
    title: 'Angkor Wat & Petra',
    introduction:
      'Across Asia and the Middle East, ancient architects carved cities and temples that still amaze engineers today.',
    importantFacts: [
      'Angkor Wat in Cambodia is the largest religious monument in the world, spanning over 160 hectares.',
      'Petra in Jordan was carved directly into rose-red sandstone cliffs by the Nabataeans.',
      'Both sites relied on clever water engineering—moats and reservoirs at Angkor, and desert cisterns at Petra.',
    ],
    examples: [
      'Walking through Petra’s narrow canyon (The Siq) to see Al-Khazneh carved into the cliff.',
      'Viewing Angkor Wat’s five lotus-shaped towers reflected in its wide moat at sunrise.',
    ],
    interestingInfo:
      'The Nabataeans collected rare desert flash floods in hidden rock channels so Petra’s gardens and fountains stayed full all year!',
    detailedExplanation:
      'Great monuments are never just about stone—they are about understanding water, climate, and community. Both Angkor Wat and Petra show how ancient civilizations turned challenging environments into thriving cultural centers.',
    relatedTopicIds: ['brihadeeswarar-temple', 'indus-valley-cities'],
  },
  {
    id: 'tolkappiyam-scripts',
    categoryId: 'languages-literature',
    title: 'Tolkappiyam & Classical Scripts',
    introduction:
      'Language preserves how a civilization thinks, sings, and remembers its past—and Tamil’s literary roots stretch back over 2,000 years.',
    importantFacts: [
      'Tolkappiyam is the oldest surviving Tamil grammar and poetics treatise.',
      'Early Tamil inscriptions were written in Tamil-Brahmi script on pottery and cave walls.',
      'Palm-leaf manuscripts (olai chuvadi) preserved Tamil classics for centuries before printing.',
    ],
    examples: [
      'Writing with a metal stylus on dried palmyra palm leaves.',
      'Studying Tolkappiyam’s rules on vowel and consonant sounds.',
    ],
    interestingInfo:
      'In 2004, Tamil became the first language in India to be officially recognized as a Classical Language!',
    detailedExplanation:
      'Before paper existed, scholars carefully etched letters onto treated palm leaves and tied them together with cord. Every generation copied older manuscripts by hand so poetry, grammar, and history would never be lost.',
    relatedTopicIds: ['thirukkural-sangam', 'cuneiform-early-writing'],
  },
  {
    id: 'cuneiform-early-writing',
    categoryId: 'languages-literature',
    title: 'Cuneiform & Early Writing',
    introduction:
      'Around 3200 BCE in Mesopotamia, people invented one of humanity’s first writing systems—changing history forever.',
    importantFacts: [
      'Sumerian scribes pressed a reed stylus into soft clay tablets to make wedge-shaped marks called Cuneiform.',
      'Writing began as a way to count grain, sheep, and trade goods.',
      'Later, Cuneiform recorded laws, astronomy, school exercises, and the Epic of Gilgamesh.',
    ],
    examples: [
      'Baking clay tablets in the sun so trade agreements lasted for centuries.',
      'Students practicing wedge signs on round clay practice disks.',
    ],
    interestingInfo:
      'Because clay tablets survived fires that destroyed wooden buildings, archaeologists can still read homework written by Mesopotamian students 4,000 years ago!',
    detailedExplanation:
      'Once humans could write ideas down, knowledge no longer depended on memory alone. Laws could be shared fairly, stories could travel across empires, and future generations could learn directly from the past.',
    relatedTopicIds: ['tolkappiyam-scripts', 'indus-valley-cities'],
  },
  {
    id: 'raman-and-ramanujan',
    categoryId: 'famous-personalities',
    title: 'Sir C. V. Raman & Srinivasa Ramanujan',
    introduction:
      'Two brilliant Indian minds—one in physics and one in mathematics—showed how curiosity and dedication can transform world science.',
    importantFacts: [
      'Sir C. V. Raman won the 1930 Nobel Prize in Physics for discovering how light scatters (the Raman Effect).',
      'India celebrates National Science Day every February 28 to honor Raman’s discovery.',
      'Srinivasa Ramanujan, born in Erode, discovered thousands of original mathematical formulas and infinite series.',
    ],
    examples: [
      'Raman became curious about why the sea looks blue during a ship voyage.',
      'Ramanujan filled notebooks with theorems on a slate before copying them onto paper.',
    ],
    interestingInfo:
      'Raman’s Nobel-winning spectrograph equipment cost only a few hundred rupees—proving that sharp observation matters more than expensive labs!',
    detailedExplanation:
      'Both scientists started with simple questions and relentless curiosity. Today, Raman spectroscopy helps doctors and chemists identify molecules, while Ramanujan’s mathematical ideas are used in computer science and black-hole physics.',
    relatedTopicIds: ['mahakavi-bharati', 'vedic-wisdom'],
  },
  {
    id: 'mahakavi-bharati',
    categoryId: 'famous-personalities',
    title: 'Mahakavi Subramania Bharati',
    introduction:
      'Subramania Bharati was a visionary Tamil poet, journalist, and freedom fighter whose clear, fearless verses inspired millions.',
    importantFacts: [
      'Born in Ettayapuram in 1882, he earned the title "Mahakavi" (Great Poet).',
      'He wrote in simple, energetic Tamil that everyday people and children could read and sing.',
      'His poems championed India’s freedom, women’s education, equality, and scientific progress.',
    ],
    examples: [
      'Writing "Panchali Sabatham" and "Kannan Pattu" as beloved Tamil classics.',
      'Composing "Odi Vilayadu Pappa" encouraging children to play, learn, and be brave.',
    ],
    interestingInfo:
      'Bharatiyar was also one of the earliest Indian journalists to publish political cartoons in newspapers!',
    detailedExplanation:
      'At a time when poetry was often written in complex language only scholars could follow, Bharati brought verse to the streets, schools, and homes. His words remind students to think boldly, respect everyone equally, and love learning.',
    relatedTopicIds: ['thirukkural-sangam', 'raman-and-ramanujan'],
  },
];
