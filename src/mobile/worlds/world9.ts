import { buildWorld } from './build';

/** Long texts and speed: everything together */
export const WORLD_9 = buildWorld(9, [
  {
    key: 'spring',
    title: { es: 'Donde nace el río', en: 'Where the River Begins' },
    intro: {
      es: 'Los textos ahora son más largos. Respira, suelta los hombros y afloja las manos: apretar el cel cansa.',
      en: 'Texts are longer now. Breathe, drop your shoulders and loosen your hands: squeezing the phone is tiring.',
    },
    wpm: 32,
    accuracy: 90,
    es: ['El río nace en la montaña, entre piedras y niebla.', 'Al principio es apenas un hilo de agua.'],
    en: ['The river begins in the mountains, among rocks and fog.', 'At first it is only a thread of water.'],
  },
  {
    key: 'hippo',
    title: { es: 'Siesta de hipopótamo', en: 'Hippo Nap' },
    intro: {
      es: 'Calma por fuera, velocidad por dentro. Lee siempre una palabra por delante.',
      en: 'Calm outside, fast inside. Always read one word ahead.',
    },
    wpm: 33,
    accuracy: 90,
    es: ['El hipopótamo pasa el día en el agua para no quemarse.', 'Sale de noche, cuando refresca, a comer hierba.'],
    en: ['The hippo spends the day in the water to stay cool.', 'It comes out at night, when the air is fresh, to eat grass.'],
  },
  {
    key: 'plans',
    title: { es: 'Planes para el sábado', en: 'Saturday Plans' },
    intro: {
      es: 'Un mensaje largo de verdad, con hora y todo, contra el reloj.',
      en: 'A real long message, with the time and everything, against the clock.',
    },
    timed: true,
    wpm: 32,
    accuracy: 90,
    es: ['¿Vamos al río el sábado? Llevo pan, queso y fruta.', 'Salimos a las 9:00 y volvemos antes de que llueva.'],
    en: ['Shall we go to the river on Saturday? I can bring lunch.', 'We leave at 9:00 and come back before it rains.'],
  },
  {
    key: 'current',
    title: { es: 'Con la corriente', en: 'With the Current' },
    intro: {
      es: 'Un consejo que vas a escribir con tus propios pulgares. Léelo bien, que sirve para el jefe.',
      en: 'A piece of advice you will type yourself. Read it well: it helps with the boss.',
    },
    wpm: 34,
    accuracy: 91,
    es: ['Escribir rápido no es correr: es no detenerse.', 'Quien lee una palabra por delante nunca se queda sin camino.'],
    en: ['Typing fast is not about rushing: it is about not stopping.', 'If you read one word ahead, you never run out of road.'],
  },
  {
    key: 'friends',
    title: { es: 'Todos al agua', en: 'Everyone In' },
    intro: {
      es: 'Última contrarreloj antes del final, con todos tus compañeros.',
      en: 'The last time trial before the end, with all your companions.',
    },
    timed: true,
    wpm: 34,
    accuracy: 91,
    es: ['Una tortuga, un tucán y un canguro cruzaron el puente.', 'El león llegó tarde, el búho se durmió y la cebra contó 14 patos.'],
    en: ['A turtle, a toucan and a kangaroo crossed the bridge.', 'The lion was late, the owl fell asleep and the zebra counted 14 ducks.'],
  },
  {
    key: 'boss',
    title: { es: 'La Gran Cascada', en: 'The Great Waterfall' },
    intro: {
      es: '¡El jefe final! Todo lo que aprendiste, en un solo salto.',
      en: 'The final boss! Everything you learned, in a single jump.',
    },
    wpm: 35,
    accuracy: 91,
    es: ['La cascada ruge al final del viaje.', 'Empezaste con un solo pulgar y hoy escribes párrafos enteros.', '¡Respira, mira el agua y salta!', 'El zoo completo te espera del otro lado.'],
    en: ['The waterfall roars at the end of the trip.', 'You began with one thumb and now you type whole paragraphs.', 'Breathe, look at the water and jump!', 'The whole zoo is waiting on the other side.'],
  },
]);
