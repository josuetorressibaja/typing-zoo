import { buildWorld } from './build';

/** Two thumbs and real words, with no capitals, accents or punctuation yet */
export const WORLD_1 = buildWorld(1, [
  {
    key: 'left',
    title: { es: 'Pulgar izquierdo', en: 'Left Thumb' },
    intro: {
      es: 'Sostén el cel con las dos manos. En este nivel todas las letras están en la mitad izquierda, así que solo trabaja ese pulgar. El derecho pone los espacios.',
      en: 'Hold your phone with both hands. Every letter in this stage is on the left half, so only that thumb works. The right one adds the spaces.',
    },
    only: 'left',
    wpm: 14,
    accuracy: 85,
    es: ['casa gata era vaca', 'rata cara seda tres', 'cesta fresca', 'gata rara verde'],
    en: ['cat red sea tea', 'water dress we are', 'street great west', 'free sweet trees'],
  },
  {
    key: 'right',
    title: { es: 'Pulgar derecho', en: 'Right Thumb' },
    intro: {
      es: 'Ahora le toca al otro lado: todas las letras están en la mitad derecha. El pulgar izquierdo descansa y te ayuda con los espacios.',
      en: 'Now the other side: every letter is on the right half. Your left thumb rests and helps with the spaces.',
    },
    only: 'right',
    wpm: 14,
    accuracy: 85,
    es: ['mi ojo uno pollo', 'mono hoyo niño humo', 'pino kilo moño', 'yo no hilo lino'],
    en: ['you him moon hill', 'lion pony milk book', 'join my pool', 'only look up'],
  },
  {
    key: 'alternate',
    title: { es: 'Ida y vuelta', en: 'Back and Forth' },
    intro: {
      es: 'El secreto para escribir rápido en el cel es turnarse. En estas palabras cada letra cambia de pulgar: mientras uno pulsa, el otro ya va buscando la siguiente.',
      en: 'The secret to typing fast on a phone is taking turns. In these words every letter switches thumbs: while one presses, the other is already on its way to the next key.',
    },
    alternates: true,
    wpm: 17,
    accuracy: 86,
    es: ['pan mapa lana pala', 'todo codo toro duro', 'ala panal rico dos', 'torito panela tus'],
    en: ['the and for them', 'make name lake also', 'fish duck rock city', 'their right visit'],
  },
  {
    key: 'space',
    title: { es: 'Saltos cortos', en: 'Short Hops' },
    intro: {
      es: 'Palabras muy cortas y muchos espacios. Pulsa el espacio con el pulgar que esté libre, el que no acaba de escribir la última letra.',
      en: 'Very short words and lots of spaces. Press the space bar with whichever thumb is free: the one that did not type the last letter.',
    },
    wpm: 18,
    accuracy: 86,
    es: ['la de el en un', 'yo voy a tu casa', 'es de mi gato', 'va al sol y a la flor'],
    en: ['it is in the sun', 'we go to my house', 'he is at the gate', 'so do we all'],
  },
  {
    key: 'dash',
    timed: true,
    title: { es: 'Carrera al portón', en: 'Dash to the Gate' },
    intro: {
      es: 'Tu primera contrarreloj. Son palabras que usas todos los días. Si te equivocas, puedes borrar o seguir de largo: el reloj no espera.',
      en: 'Your first time trial. These are words you use every day. If you slip, you can delete or just keep going: the clock will not wait.',
    },
    wpm: 20,
    accuracy: 87,
    es: ['hola buen amigo', 'gracias por venir', 'mucho tiempo juntos', 'nada nuevo por ahora'],
    en: ['hello good friend', 'thanks for coming', 'some time together', 'nothing new for now'],
  },
  {
    key: 'chat',
    title: { es: 'Mensajes del patio', en: 'Backyard Messages' },
    intro: {
      es: 'Frases completas, como las de un chat. Lee una palabra por delante de la que escribes y no te detengas en los espacios.',
      en: 'Whole sentences, like the ones in a chat. Read one word ahead of the one you are typing and do not stop at the spaces.',
    },
    wpm: 21,
    accuracy: 88,
    es: ['ya voy para la casa', 'hoy hace mucho sol', 'el perro duerme afuera', 'te espero en el patio'],
    en: ['we will be home soon', 'it is very sunny today', 'the dog sleeps outside', 'see you in the garden'],
  },
  {
    key: 'boss',
    title: { es: 'La Casa de la Tortuga', en: "The Turtle's House" },
    intro: {
      es: '¡El jefe del patio! Todo lo que practicaste, con el reloj en contra. La tortuga llega porque no se detiene: mantén un ritmo parejo.',
      en: 'The backyard boss! Everything you practiced, against the clock. The turtle gets there because it never stops: keep an even rhythm.',
    },
    wpm: 22,
    accuracy: 88,
    es: ['la tortuga camina lento', 'pero nunca se detiene', 'cruza todo el patio', 'pasa junto a las flores', 'y llega feliz a su casa'],
    en: ['the turtle walks slowly', 'but it never stops', 'it crosses the whole yard', 'goes past the flowers', 'and gets home happy'],
  },
]);
