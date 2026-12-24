import { buildWorld } from './build';

/** Accents in Spanish, apostrophes in English, and quotes and hyphens in both */
export const WORLD_5 = buildWorld(5, [
  {
    key: 'accents',
    title: { es: 'Vocales con tilde', en: 'Apostrophes' },
    intro: {
      es: 'Mantén pulsada la vocal y desliza el dedo hasta la que lleva tilde. No esperes a que el teclado la ponga por ti: aquí no vale.',
      en: 'The apostrophe is on the 123 page. Your keyboard may try to add it for you, but here that does not count.',
    },
    wpm: 20,
    accuracy: 86,
    es: ['papá mamá café', 'aquí allí así', 'está será irá', 'árbol lápiz fácil'],
    en: ["it's don't can't", "I'm you're we're", "that's what's", "she won't go"],
  },
  {
    key: 'more',
    title: { es: 'Ratón y pingüino', en: 'Hyphens' },
    intro: {
      es: 'Más tildes y una invitada: la Ü, que también sale al mantener pulsada la U.',
      en: 'The hyphen is also on the 123 page. It joins two words into one, with no spaces around it.',
    },
    wpm: 20,
    accuracy: 86,
    es: ['ratón jamón camión', 'pingüino cigüeña', 'música público', 'él bebió té'],
    en: ['well-known ice-cold', 'twenty-two', 'half-moon old-time', 'snow-white owl'],
  },
  {
    key: 'quotes',
    title: { es: 'Comillas y guiones', en: 'Quotes' },
    intro: {
      es: 'Las comillas y el guion están en la página 123. No importa si tu teclado las pone rectas o curvas: valen las dos.',
      en: 'Quotes are on the 123 page. It does not matter if your keyboard makes them straight or curly: both count.',
    },
    wpm: 20,
    accuracy: 86,
    es: ['"Buenas noches"', 'un búho "Tito"', 'gris-azul', '"Duerme bien", dijo.'],
    en: ['"Good night"', 'an owl named "Bo"', '"Sleep well," she said.', '"See you soon."'],
  },
  {
    key: 'hurry',
    title: { es: 'Antes de que nieve', en: 'Before It Snows' },
    intro: {
      es: 'Contrarreloj con tildes. Mantén pulsado lo justo: en cuanto salga la vocal, sigue.',
      en: 'A time trial with apostrophes. Go to the 123 page and come right back.',
    },
    timed: true,
    wpm: 22,
    accuracy: 87,
    es: ['¿Qué día es hoy?', 'Mañana será miércoles.', 'Así está mejor.', '¿Dónde está Andrés?'],
    en: ["What's the plan?", "We'll be late, I'm sure.", "It's cold, isn't it?", "Let's go home."],
  },
  {
    key: 'night',
    title: { es: 'La noche blanca', en: 'White Night' },
    intro: {
      es: 'Una noche tranquila, oración por oración. Las tildes ya son parte de la palabra.',
      en: 'A quiet night, sentence by sentence. By now the marks are just part of the word.',
    },
    wpm: 23,
    accuracy: 87,
    es: ['La noche llegó despacio.', 'El búho cantó tres veces.', 'Nevó sobre el jardín.', 'Después salió la luna.'],
    en: ["The night didn't rush.", "The owl's call was soft.", "It's a snow-white world.", 'Then the moon came out.'],
  },
  {
    key: 'boss',
    title: { es: 'La Montaña Helada', en: 'The Frozen Mountain' },
    intro: {
      es: '¡El jefe de la tundra! Tildes, comillas y signos en plena ventisca.',
      en: 'The tundra boss! Apostrophes, quotes and hyphens in the middle of a blizzard.',
    },
    wpm: 23,
    accuracy: 87,
    es: ['El búho voló sobre el monte.', '"¿Quién anda ahí?", preguntó.', 'Era solo el viento, frío y veloz.', 'La montaña guardó el secreto.'],
    en: ['The owl flew over the hill.', '"Who\'s there?" it asked.', 'It was only the ice-cold wind.', "The mountain didn't say a word."],
  },
]);
