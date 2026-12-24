import { buildWorld } from './build';

/** Aim: neighbor keys, double letters, the edges of the keyboard and longer words */
export const WORLD_2 = buildWorld(2, [
  {
    key: 'neighbors',
    title: { es: 'Letras vecinas', en: 'Next-Door Keys' },
    intro: {
      es: 'Las teclas pegadas son las que más se confunden: la E con la R, la O con la P. Apunta al centro de cada tecla, no al borde.',
      en: 'Keys that sit side by side are the easiest to mix up: E and R, O and P. Aim for the middle of each key, not the edge.',
    },
    wpm: 21,
    accuracy: 87,
    es: ['pero tres tierra', 'oso piso pollo', 'treinta viernes', 'puerta abierta'],
    en: ['were there trees', 'point polite oil', 'great weather', 'open your door'],
  },
  {
    key: 'doubles',
    title: { es: 'Letras dobles', en: 'Double Letters' },
    intro: {
      es: 'Dos toques rápidos con el mismo pulgar, sin levantarlo mucho. Si vas muy fuerte, el segundo toque se pierde.',
      en: 'Two quick taps with the same thumb, without lifting it too far. Press too hard and the second tap gets lost.',
    },
    wpm: 22,
    accuracy: 87,
    es: ['perro carro torre', 'lluvia calle silla', 'correr arriba', 'leer llave barrer'],
    en: ['tree book small', 'happy letter coffee', 'summer hello', 'yellow balloon'],
  },
  {
    key: 'edges',
    title: { es: 'Las orillas', en: 'The Edges' },
    intro: {
      es: 'La Q, la A y la P quedan en la orilla de la pantalla. Estira el pulgar sin mover la mano y vuelve al centro.',
      en: 'Q, A and P sit at the edge of the screen. Stretch your thumb without moving your hand, then come back to the middle.',
    },
    wpm: 22,
    accuracy: 87,
    es: ['que pala pequeña', 'quince peras', 'paquete opaco', 'aquella playa'],
    en: ['quick apple plan', 'a quiet place', 'equal pay', 'plaza queen papa'],
  },
  {
    key: 'vines',
    title: { es: 'De liana en liana', en: 'Vine to Vine' },
    intro: {
      es: 'Contrarreloj con palabras largas. Divídelas en sílabas: es más fácil llevar el ritmo por pedacitos.',
      en: 'A time trial with long words. Split them into syllables: the rhythm is easier in small pieces.',
    },
    timed: true,
    wpm: 23,
    accuracy: 87,
    es: ['mariposa naranja', 'caminar despacio', 'chocolate caliente', 'maravilla'],
    en: ['butterfly orange', 'walking slowly', 'chocolate morning', 'wonderful'],
  },
  {
    key: 'voices',
    title: { es: 'Voces de la selva', en: 'Jungle Voices' },
    intro: {
      es: 'Frases completas otra vez. Mantén la vista en el texto y solo baja los ojos al teclado cuando lo necesites.',
      en: 'Whole sentences again. Keep your eyes on the text and look down at the keyboard only when you need to.',
    },
    wpm: 24,
    accuracy: 88,
    es: ['el loro repite todo', 'la rana salta al agua', 'llueve sobre las hojas', 'el mono come fruta'],
    en: ['the parrot repeats it', 'a frog jumps in water', 'rain falls on the leaves', 'the monkey eats fruit'],
  },
  {
    key: 'boss',
    title: { es: 'El Templo Perdido', en: 'The Lost Temple' },
    intro: {
      es: '¡El jefe de la selva! Letras vecinas, dobles y de la orilla, todo junto y con reloj.',
      en: 'The jungle boss! Neighbors, doubles and edges, all together and against the clock.',
    },
    wpm: 24,
    accuracy: 88,
    es: ['el templo duerme en la selva', 'las lianas cubren la puerta', 'un loro cuida la entrada', 'solo pasa quien sabe esperar'],
    en: ['the temple sleeps in the jungle', 'vines cover the old door', 'a toucan guards the entrance', 'only the patient may pass'],
  },
]);
