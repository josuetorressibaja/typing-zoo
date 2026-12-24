import { buildWorld } from './build';

/** The most common words and endings, until they come out in one go */
export const WORLD_7 = buildWorld(7, [
  {
    key: 'common',
    title: { es: 'Las de siempre', en: 'The Usual Ones' },
    intro: {
      es: 'Estas palabras son casi la mitad de lo que escribes. Practícalas hasta que cada una salga como un solo movimiento.',
      en: 'These words are almost half of what you type. Practice them until each one comes out as a single move.',
    },
    wpm: 28,
    accuracy: 89,
    es: ['que de la el en y', 'a los se del las un', 'por con no una su', 'para es al lo como'],
    en: ['the be to of and a', 'in that have it for', 'not on with he as', 'you do at this but'],
  },
  {
    key: 'more',
    title: { es: 'Otras de siempre', en: 'More Usual Ones' },
    intro: {
      es: 'Un poco más largas, pero igual de comunes. No las deletrees: piénsalas enteras.',
      en: 'A little longer, but just as common. Do not spell them out: think of the whole word.',
    },
    wpm: 28,
    accuracy: 89,
    es: ['más pero sus le ya', 'este sí porque esta', 'entre cuando muy sin', 'sobre también me hasta'],
    en: ['his by from they we', 'say her she or an will', 'my one all would there', 'their what so up out'],
  },
  {
    key: 'endings',
    title: { es: 'Finales repetidos', en: 'Same Old Endings' },
    intro: {
      es: 'Muchas palabras terminan igual. Si tus pulgares se saben el final, solo tienes que pensar en el principio.',
      en: 'Many words end the same way. If your thumbs know the ending, you only have to think about the beginning.',
    },
    wpm: 28,
    accuracy: 89,
    es: ['canción nación acción', 'rápidamente solamente', 'jugando comiendo', 'ciudad verdad'],
    en: ['station nation action', 'quickly slowly', 'playing eating', 'kindness darkness'],
  },
  {
    key: 'mud',
    title: { es: 'Carrera en el lodo', en: 'Mud Race' },
    intro: {
      es: 'Contrarreloj con palabras comunes. Aquí se gana en los espacios: no te detengas entre palabras.',
      en: 'A time trial with common words. You win it in the spaces: do not stop between words.',
    },
    timed: true,
    wpm: 30,
    accuracy: 89,
    es: ['todo el mundo tiene algo', 'hay que hacer las cosas', 'cada día es diferente', 'nunca se sabe'],
    en: ['everyone has something', 'there is work to do', 'every day is different', 'you never know'],
  },
  {
    key: 'replies',
    title: { es: 'Respuestas rápidas', en: 'Quick Replies' },
    intro: {
      es: 'Mensajes que ya has escrito mil veces. Seguro te salen casi sin pensar.',
      en: 'Messages you have typed a thousand times. They should come out almost without thinking.',
    },
    wpm: 30,
    accuracy: 89,
    es: ['¿Qué tal? Todo bien por acá.', 'Te llamo cuando salga.', 'Dime si necesitas algo.'],
    en: ['How are you? All good here.', "I'll call you when I leave.", 'Tell me if you need anything.'],
  },
  {
    key: 'boss',
    title: { es: 'El Manglar Dormido', en: 'The Sleeping Mangrove' },
    intro: {
      es: '¡El jefe del pantano! El cocodrilo espera a que te aceleres. No caigas: ritmo y precisión.',
      en: 'The swamp boss! The crocodile is waiting for you to rush. Do not fall for it: rhythm and accuracy.',
    },
    wpm: 30,
    accuracy: 90,
    es: ['El cocodrilo espera sin moverse.', 'Parece un tronco viejo en el agua.', 'Nadie lo ve, pero él lo ve todo.', 'La paciencia también es velocidad.'],
    en: ['The crocodile waits without moving.', 'It looks like an old log in the water.', 'Nobody sees it, but it sees it all.', 'Patience is also a kind of speed.'],
  },
]);
