import { LearningTopic } from '@/types';

export const INDIAN_TAMIL_WORLD_TOPICS: readonly LearningTopic[] = [
  {
    id: 'vedic-wisdom',
    categoryId: 'indian-culture',
    title: 'Vedic Wisdom & Philosophy',
    introduction:
      'Ancient Indian thinkers asked deep questions about life, nature, duty, and how people can live peacefully together.',
    importantFacts: [
      'The four Vedas—Rigveda, Samaveda, Yajurveda, and Atharvaveda—are among the oldest surviving texts in the world.',
      'The Upanishads focus on self-knowledge, meditation, and the connection between all living beings.',
      'The Bhagavad Gita teaches performing one’s duty (dharma) sincerely without selfish worry about rewards.',
    ],
    examples: [
      'Practicing yoga and breathing exercises (pranayama) for calm focus in school.',
      'Using the motto "Vasudhaiva Kutumbakam" (The world is one family) in global gatherings.',
    ],
    interestingInfo:
      'The Sanskrit word "Veda" simply means "knowledge," and for centuries verses were memorized and passed down orally with exact pronunciation!',
    detailedExplanation:
      'Early Indian philosophy grew through discussions between teachers and students in forest schools called Gurukulas. Instead of separating science, ethics, and daily life, these teachings encouraged curiosity, kindness, and harmony with nature. Today, ideas like mindfulness, yoga, and non-violence (ahimsa) continue to influence people around the globe.',
    relatedTopicIds: ['classical-indian-music', 'thirukkural-sangam'],
  },
  {
    id: 'classical-indian-music',
    categoryId: 'indian-culture',
    title: 'Classical Music: Hindustani & Carnatic',
    introduction:
      'Indian classical music is built on two main pillars: melody (raga) and rhythm (tala), allowing artists to improvise live on stage.',
    importantFacts: [
      'Hindustani music developed in North India, while Carnatic music flourished in South India.',
      'A raga is a set of musical notes arranged to create a specific mood, time of day, or emotion.',
      'A tala is a repeating cycle of beats kept by percussion instruments like the tabla or mridangam.',
    ],
    examples: [
      'Listening to a morning raga played on a sitar or bansuri flute.',
      'Attending a December Carnatic music concert in Chennai featuring violin and mridangam.',
    ],
    interestingInfo:
      'Unlike Western sheet music where every note is written down beforehand, Indian classical musicians create much of their performance spontaneously within the rules of a raga!',
    detailedExplanation:
      'Students learn Indian classical music by listening closely to their teacher (guru) and practicing vocal scales called swaras (Sa, Ri, Ga, Ma, Pa, Da, Ni). Over time, they learn how to bend notes smoothly and weave rhythmic patterns that meet the percussionist right on the first beat of the cycle.',
    relatedTopicIds: ['bharatanatyam-dance', 'vedic-wisdom'],
  },
  {
    id: 'thirukkural-sangam',
    categoryId: 'tamil-culture',
    title: 'Thirukkural & Sangam Poetry',
    introduction:
      'Tamil literature is celebrated for its clarity, warmth, and timeless advice on how to live an honest and joyful life.',
    importantFacts: [
      'Thiruvalluvar wrote the Thirukkural, containing 1,330 short two-line couplets.',
      'The book is divided into three sections: Virtue (Aram), Wealth (Porul), and Love (Inbam).',
      'Sangam poetry (300 BCE–300 CE) grouped human emotions and nature into five landscapes called Thinai.',
    ],
    examples: [
      'Kural 391 teaches that learning is the true wealth that no one can steal.',
      'Sangam poets used mountains, forests, farmlands, coasts, and deserts to reflect human feelings.',
    ],
    interestingInfo:
      'Each couplet in the Thirukkural has exactly seven words—four on the first line and three on the second—making it easy for students to memorize!',
    detailedExplanation:
      'Even though Thirukkural was written around two thousand years ago, it does not belong to just one group or time. It speaks directly to students, leaders, and families about kindness, gratitude, truthfulness, and hard work. Because of its universal message, it has been translated into dozens of world languages.',
    relatedTopicIds: ['tolkappiyam-scripts', 'mahakavi-bharati'],
  },
  {
    id: 'pongal-kolam-traditions',
    categoryId: 'tamil-culture',
    title: 'Pongal & Kolam Traditions',
    introduction:
      'Pongal is Tamil Nadu’s joyful four-day harvest festival that thanks the sun, rain, soil, and farm animals for feeding everyone.',
    importantFacts: [
      'Pongal is celebrated every mid-January when the winter sun begins moving northward.',
      'Families cook sweet rice with milk and jaggery in a decorated clay pot until it boils over.',
      'Kolam patterns are drawn at dawn using rice flour to welcome guests and feed tiny creatures.',
    ],
    examples: [
      'Mattu Pongal honors cattle with flower garlands and painted horns for helping farmers.',
      'Drawing symmetrical dot-grid Kolams outside homes every morning.',
    ],
    interestingInfo:
      'The word "Pongal" means "to boil over," symbolizing abundance, happiness, and shared prosperity for the whole neighborhood!',
    detailedExplanation:
      'Before Pongal begins, people clean their homes and recycle old items on Bhogi. On Thai Pongal day, families gather outdoors to cook together under the morning sun. Meanwhile, Kolam art combines geometry and generosity—the rice flour feeds ants and birds while brightening the street.',
    relatedTopicIds: ['loy-krathong-lanterns', 'indian-banana-leaf'],
  },
  {
    id: 'wabi-sabi-japan',
    categoryId: 'world-culture',
    title: 'Japanese Wabi-Sabi & Tea Rituals',
    introduction:
      'In Japan, Wabi-Sabi is a gentle way of looking at the world that appreciates simplicity, nature, and the beauty of imperfection.',
    importantFacts: [
      'Wabi-Sabi values handmade objects that show age, wear, and authentic character.',
      'Kintsugi repairs cracked pottery with lacquer dusted in gold rather than hiding the break.',
      'The Japanese tea ceremony (Chanoyu) practices calm focus, respect, and hospitality.',
    ],
    examples: [
      'Admiring a hand-shaped ceramic teacup with natural glaze marks.',
      'Using Kintsugi to turn a broken bowl into an even more treasured keepsake.',
    ],
    interestingInfo:
      'Instead of throwing away a chipped mug, Kintsugi treats the repair as a golden chapter in the object’s life story!',
    detailedExplanation:
      'Modern life often tells us that things must look brand new and identical to be valuable. Wabi-Sabi reminds students that nothing is permanent or flawless, and that natural textures, quiet moments, and honest effort have their own special beauty.',
    relatedTopicIds: ['batik-textile-art', 'ubuntu-philosophy'],
  },
  {
    id: 'ubuntu-philosophy',
    categoryId: 'world-culture',
    title: 'African Ubuntu Philosophy',
    introduction:
      'Ubuntu is a Southern African value system summed up by the phrase: "I am because we are."',
    importantFacts: [
      'Ubuntu comes from the Nguni Bantu languages of Southern Africa.',
      'It teaches that a person grows and thrives through kindness, fairness, and community support.',
      'Leaders like Nelson Mandela and Desmond Tutu highlighted Ubuntu in building unity.',
    ],
    examples: [
      'Helping a classmate understand a difficult lesson so the whole class succeeds.',
      'Sharing resources in a neighborhood during celebrations or tough times.',
    ],
    interestingInfo:
      'The popular open-source operating system "Ubuntu" was named after this philosophy to reflect sharing knowledge freely with everyone!',
    detailedExplanation:
      'Ubuntu encourages us to look beyond "me" and think about "us." When people listen with respect, forgive mistakes, and care for neighbors, everyone’s dignity is protected. It is a practical everyday guide for teamwork in schools, sports, and communities.',
    relatedTopicIds: ['wabi-sabi-japan', 'korean-kimjang'],
  },
];
