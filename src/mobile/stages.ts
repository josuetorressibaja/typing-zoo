import { Language, StageMode } from '../types';

export type Thumb = 'left' | 'right';

/** Letter keys of a phone keyboard, row by row */
export const PHONE_ROWS: Record<Language, string[]> = {
  es: ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm'],
  en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
};

const LEFT_KEYS = 'qwertasdfgzxcv';
const RIGHT_KEYS = 'yuiophjklñbnm';

/** The thumb that presses a key, or null for the space bar, which takes either */
export function thumbFor(ch: string): Thumb | null {
  if (LEFT_KEYS.includes(ch)) return 'left';
  if (RIGHT_KEYS.includes(ch)) return 'right';
  return null;
}

export interface MobileStage {
  id: string;
  code: string;
  mode: StageMode;
  title: Record<Language, string>;
  intro: Record<Language, string>;
  /** Thumb the stage trains alone */
  only?: Thumb;
  /** Every word switches thumbs on each letter */
  alternates?: boolean;
  targetWpm: number;
  minAccuracy: number;
  /** Seconds to finish, in time trials and bosses */
  timeLimitSec?: number;
  /** Typed one after another, with a space between lines */
  lines: Record<Language, string[]>;
}

export const MOBILE_WORLD = {
  name: { es: 'Patio de Casa', en: 'Backyard' } as Record<Language, string>,
  color: '#5cb85c',
};

/** World 1: two thumbs, real words, and no capitals, accents or punctuation yet */
export const MOBILE_STAGES: MobileStage[] = [
  {
    id: 'm1-left',
    code: '1-1',
    mode: 'standard',
    title: { es: 'Pulgar izquierdo', en: 'Left Thumb' },
    intro: {
      es: 'Sostén el cel con las dos manos. En este nivel todas las letras están en la mitad izquierda, así que solo trabaja ese pulgar. El derecho pone los espacios.',
      en: 'Hold your phone with both hands. Every letter in this stage is on the left half, so only that thumb works. The right one adds the spaces.',
    },
    only: 'left',
    targetWpm: 14,
    minAccuracy: 85,
    lines: {
      es: ['casa gata era vaca', 'rata cara seda tres', 'cesta fresca', 'gata rara verde'],
      en: ['cat red sea tea', 'water dress we are', 'street great west', 'free sweet trees'],
    },
  },
  {
    id: 'm1-right',
    code: '1-2',
    mode: 'standard',
    title: { es: 'Pulgar derecho', en: 'Right Thumb' },
    intro: {
      es: 'Ahora le toca al otro lado: todas las letras están en la mitad derecha. El pulgar izquierdo descansa y te ayuda con los espacios.',
      en: 'Now the other side: every letter is on the right half. Your left thumb rests and helps with the spaces.',
    },
    only: 'right',
    targetWpm: 14,
    minAccuracy: 85,
    lines: {
      es: ['mi ojo uno pollo', 'mono hoyo niño humo', 'pino kilo moño', 'yo no hilo lino'],
      en: ['you him moon hill', 'lion pony milk book', 'join my pool', 'only look up'],
    },
  },
  {
    id: 'm1-alternate',
    code: '1-3',
    mode: 'standard',
    title: { es: 'Ida y vuelta', en: 'Back and Forth' },
    intro: {
      es: 'El secreto para escribir rápido en el cel es turnarse. En estas palabras cada letra cambia de pulgar: mientras uno pulsa, el otro ya va buscando la siguiente.',
      en: 'The secret to typing fast on a phone is taking turns. In these words every letter switches thumbs: while one presses, the other is already on its way to the next key.',
    },
    alternates: true,
    targetWpm: 17,
    minAccuracy: 86,
    lines: {
      es: ['pan mapa lana pala', 'todo codo toro duro', 'ala panal rico dos', 'torito panela tus'],
      en: ['the and for them', 'make name lake also', 'fish duck rock city', 'their right visit'],
    },
  },
  {
    id: 'm1-space',
    code: '1-4',
    mode: 'standard',
    title: { es: 'Saltos cortos', en: 'Short Hops' },
    intro: {
      es: 'Palabras muy cortas y muchos espacios. Pulsa el espacio con el pulgar que esté libre, el que no acaba de escribir la última letra.',
      en: 'Very short words and lots of spaces. Press the space bar with whichever thumb is free: the one that did not type the last letter.',
    },
    targetWpm: 18,
    minAccuracy: 86,
    lines: {
      es: ['la de el en un', 'yo voy a tu casa', 'es de mi gato', 'va al sol y a la flor'],
      en: ['it is in the sun', 'we go to my house', 'he is at the gate', 'so do we all'],
    },
  },
  {
    id: 'm1-dash',
    code: '1-5',
    mode: 'time-trial',
    title: { es: 'Carrera al portón', en: 'Dash to the Gate' },
    intro: {
      es: 'Tu primera contrarreloj. Son palabras que usas todos los días. Si te equivocas, puedes borrar o seguir de largo: el reloj no espera.',
      en: 'Your first time trial. These are words you use every day. If you slip, you can delete or just keep going: the clock will not wait.',
    },
    targetWpm: 20,
    minAccuracy: 87,
    timeLimitSec: 60,
    lines: {
      es: ['hola buen amigo', 'gracias por venir', 'mucho tiempo juntos', 'nada nuevo por ahora'],
      en: ['hello good friend', 'thanks for coming', 'some time together', 'nothing new for now'],
    },
  },
  {
    id: 'm1-chat',
    code: '1-6',
    mode: 'standard',
    title: { es: 'Mensajes del patio', en: 'Backyard Messages' },
    intro: {
      es: 'Frases completas, como las de un chat. Lee una palabra por delante de la que escribes y no te detengas en los espacios.',
      en: 'Whole sentences, like the ones in a chat. Read one word ahead of the one you are typing and do not stop at the spaces.',
    },
    targetWpm: 21,
    minAccuracy: 88,
    lines: {
      es: ['ya voy para la casa', 'hoy hace mucho sol', 'el perro duerme afuera', 'te espero en el patio'],
      en: ['we will be home soon', 'it is very sunny today', 'the dog sleeps outside', 'see you in the garden'],
    },
  },
  {
    id: 'm1-boss',
    code: '1-★',
    mode: 'boss',
    title: { es: 'La Casa de la Tortuga', en: "The Turtle's House" },
    intro: {
      es: '¡El jefe del patio! Todo lo que practicaste, con el reloj en contra. La tortuga llega porque no se detiene: mantén un ritmo parejo.',
      en: 'The backyard boss! Everything you practiced, against the clock. The turtle gets there because it never stops: keep an even rhythm.',
    },
    targetWpm: 22,
    minAccuracy: 88,
    timeLimitSec: 85,
    lines: {
      es: ['la tortuga camina lento', 'pero nunca se detiene', 'cruza todo el patio', 'pasa junto a las flores', 'y llega feliz a su casa'],
      en: ['the turtle walks slowly', 'but it never stops', 'it crosses the whole yard', 'goes past the flowers', 'and gets home happy'],
    },
  },
];

export const stageText = (stage: MobileStage, lang: Language) => stage.lines[lang].join(' ');
