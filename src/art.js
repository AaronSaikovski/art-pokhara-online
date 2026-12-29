export const art = [
  {
    id: 1,
    name: ['Himalayan Dawn', 'हिमालयको बिहानी'],
    artist: ['Sample artist · Maya', 'नमुना कलाकार · माया'],
    cat: 'landscape',
    medium: ['Oil on canvas', 'क्यानभासमा तेल रङ'],
    size: '60 × 60 cm',
    priceBand: 'mid',
    desc: [
      'An atmospheric view of the Himalayas as the first golden light touches the snowy peaks, rendered with expressive brushwork.',
      'हिमालका हिउँले ढाकिएका शिखरमा बिहानीको सुनौलो प्रकाश पर्दै गरेको भावपूर्ण चित्र।',
    ],
  },
  {
    id: 2,
    name: ['Streets of Kathmandu', 'काठमाडौंका गल्लीहरू'],
    artist: ['Sample artist · Arun', 'नमुना कलाकार · अरुण'],
    cat: 'lifestyle',
    medium: ['Watercolour on paper', 'कागजमा जलरङ'],
    size: '45 × 45 cm',
    priceBand: 'low',
    desc: [
      'Warm earth tones capture the layered architecture and everyday rhythm of Kathmandu.',
      'न्यानो माटो रङले काठमाडौंको वास्तुकला र दैनिकीलाई चित्रण गर्छ।',
    ],
  },
  {
    id: 3,
    name: ['Quiet Geometry', 'शान्त ज्यामिति'],
    artist: ['Sample artist · Rina', 'नमुना कलाकार · रिना'],
    cat: 'abstract',
    medium: ['Acrylic on canvas', 'क्यानभासमा एक्रिलिक रङ'],
    size: '50 × 50 cm',
    priceBand: 'mid',
    desc: [
      'An expressive interplay of curved shapes, warm hues and thoughtful negative space.',
      'वक्र आकार, न्यानो रङ र खाली ठाउँको कलात्मक संयोजन।',
    ],
  },
  {
    id: 4,
    name: ['Stillness at Phewa', 'फेवातालको शान्ति'],
    artist: ['Sample artist · Maya', 'नमुना कलाकार · माया'],
    cat: 'landscape',
    medium: ['Oil on canvas', 'क्यानभासमा तेल रङ'],
    size: '60 × 60 cm',
    priceBand: 'high',
    desc: [
      'Reflections in blue-green water meet soft golden light in this tranquil lakeside scene.',
      'नीलो हरियो पानीमा सुनौलो प्रकाशको प्रतिबिम्ब देखिने शान्त ताल दृश्य।',
    ],
  },
  {
    id: 5,
    name: ['Sacred Symmetry', 'पवित्र सममिति'],
    artist: ['Sample artist · Arun', 'नमुना कलाकार · अरुण'],
    cat: 'traditional',
    medium: ['Gouache on paper', 'कागजमा ग्वास रङ'],
    size: '40 × 40 cm',
    priceBand: 'high',
    desc: [
      'A richly detailed floral mandala inspired by traditional decorative patterns and symbolism.',
      'परम्परागत बुट्टा र प्रतीकबाट प्रेरित सूक्ष्म विवरण भएको पुष्प मण्डला।',
    ],
  },
  {
    id: 6,
    name: ['Woman in Bloom', 'फुल्दै गरेकी नारी'],
    artist: ['Sample artist · Rina', 'नमुना कलाकार · रिना'],
    cat: 'portrait',
    medium: ['Acrylic on canvas', 'क्यानभासमा एक्रिलिक रङ'],
    size: '50 × 50 cm',
    priceBand: 'mid',
    desc: [
      'A contemporary portrait celebrating colour, identity and expression.',
      'रङ, पहिचान र अभिव्यक्तिलाई उजागर गर्ने समसामयिक व्यक्तिचित्र।',
    ],
  },
];

export const categories = ['all', 'landscape', 'lifestyle', 'portrait', 'traditional', 'abstract'];
export const priceBands = ['low', 'mid', 'high'];

export function imageUrl(artwork) {
  return `assets/art-${artwork.id}.jpg`;
}
