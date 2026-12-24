import { buildWorld } from './build';

/** Rhythm: typing at one even pace, sentence after sentence */
export const WORLD_8 = buildWorld(8, [
  {
    key: 'steady',
    title: { es: 'Paso parejo', en: 'Steady Steps' },
    intro: {
      es: 'Imagina un tambor: una tecla por golpe. Es mejor ir parejo que ir a tirones.',
      en: 'Imagine a drum: one key per beat. Going evenly is better than going in bursts.',
    },
    wpm: 30,
    accuracy: 90,
    es: ['el oso camina con calma', 'paso a paso llega lejos', 'sin prisa y sin pausa'],
    en: ['the bear walks with calm', 'step by step it goes far', 'no rush and no rest'],
  },
  {
    key: 'eyes',
    title: { es: 'Ojos arriba', en: 'Eyes Up' },
    intro: {
      es: 'Intenta no mirar el teclado en todo el nivel. Si te equivocas, sigue: tus pulgares van a aprender el camino.',
      en: 'Try not to look at the keyboard for the whole stage. If you slip, keep going: your thumbs will learn the way.',
    },
    wpm: 30,
    accuracy: 89,
    es: ['Mira el texto, no las teclas.', 'Tus pulgares ya saben el camino.', 'Confía en ellos.'],
    en: ['Look at the text, not the keys.', 'Your thumbs know the way by now.', 'Trust them.'],
  },
  {
    key: 'twisters',
    title: { es: 'Trabalenguas', en: 'Tongue Twisters' },
    intro: {
      es: 'Difíciles de decir y difíciles de escribir. Ve despacio en las letras que se repiten.',
      en: 'Hard to say and hard to type. Slow down on the letters that repeat.',
    },
    wpm: 28,
    accuracy: 88,
    es: ['Tres tristes tigres', 'tragaban trigo en un trigal.', 'Pablito clavó un clavito.'],
    en: ['She sells sea shells', 'by the sea shore.', 'How much wood would', 'a woodchuck chuck?'],
  },
  {
    key: 'honey',
    title: { es: 'La miel es del que corre', en: 'Race for the Honey' },
    intro: {
      es: 'Contrarreloj de oraciones. Empieza tranquilo y acelera cuando sientas el ritmo.',
      en: 'A time trial of sentences. Start calm and speed up once you feel the rhythm.',
    },
    timed: true,
    wpm: 32,
    accuracy: 90,
    es: ['Las abejas hacen miel dorada.', 'El oso la huele desde lejos.', 'Corre, trepa y mete la pata.'],
    en: ['The bees make golden honey.', 'The bear smells it from afar.', 'It runs, climbs and digs in.'],
  },
  {
    key: 'forest',
    title: { es: 'Olor a pino', en: 'Smell of Pine' },
    intro: {
      es: 'Un paseo sin reloj para afinar la precisión antes del jefe.',
      en: 'A walk with no clock, to polish your accuracy before the boss.',
    },
    wpm: 32,
    accuracy: 90,
    es: ['Huele a pino y a tierra mojada.', 'Una ardilla esconde su bellota.', 'Mañana no recordará dónde.'],
    en: ['It smells of pine and wet soil.', 'A squirrel hides its acorn.', 'Tomorrow it will forget where.'],
  },
  {
    key: 'boss',
    title: { es: 'El Gran Roble', en: 'The Great Oak' },
    intro: {
      es: '¡El jefe del bosque! Cuatro oraciones seguidas al mismo paso, de principio a fin.',
      en: 'The forest boss! Four sentences in a row at the same pace, from start to finish.',
    },
    wpm: 33,
    accuracy: 90,
    es: ['El gran roble tiene mil ramas.', 'En cada rama vive una historia.', 'El oso se sienta a escucharlas', 'hasta que el sol se esconde.'],
    en: ['The great oak has a thousand branches.', 'A story lives on every branch.', 'The bear sits down to listen', 'until the sun goes away.'],
  },
]);
