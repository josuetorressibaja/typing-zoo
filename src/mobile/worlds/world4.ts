import { buildWorld } from './build';

/** Capitals and punctuation */
export const WORLD_4 = buildWorld(4, [
  {
    key: 'capitals',
    title: { es: 'Mayúsculas', en: 'Capitals' },
    intro: {
      es: 'Toca la flecha ⇧ y luego la letra. Solo sube una: después el teclado vuelve solo a minúsculas.',
      en: 'Tap the ⇧ arrow, then the letter. Only one goes up: the keyboard returns to lowercase by itself.',
    },
    wpm: 21,
    accuracy: 86,
    es: ['Ana Luis Marta', 'Egipto Nilo Cairo', 'Pedro vive en Lima', 'Carmen y Diego'],
    en: ['Anna Luke Mary', 'Egypt Nile Cairo', 'Peter lives in Rome', 'Karen and David'],
  },
  {
    key: 'stops',
    title: { es: 'Punto y coma', en: 'Stops and Commas' },
    intro: {
      es: 'En muchos teclados el punto y la coma están junto al espacio; en otros, en la página 123. Aquí no vale tocar dos veces el espacio para poner el punto.',
      en: 'On many keyboards the period and comma sit next to the space bar; on others they are on the 123 page. Tapping space twice to get a period does not count here.',
    },
    wpm: 21,
    accuracy: 86,
    es: ['Hola, Ana. Ya voy.', 'Pan, leche, arroz.', 'Primero uno, luego otro.'],
    en: ['Hi, Anna. On my way.', 'Bread, milk, rice.', 'First one, then another.'],
  },
  {
    key: 'questions',
    title: { es: 'Preguntas', en: 'Questions' },
    intro: {
      es: 'En español la pregunta se abre y se cierra. Para el ¿, mantén pulsado el ? hasta que aparezca.',
      en: 'The question mark is usually on the 123 page. Type it and go straight back to the letters.',
    },
    wpm: 20,
    accuracy: 86,
    es: ['¿Vienes hoy?', '¿Quieres pan o fruta?', '¿Listo para salir?', '¿Te gusta el mar?'],
    en: ['Are you here?', 'Do you want some tea?', 'Ready to go?', 'Is this your camel?'],
  },
  {
    key: 'shouts',
    title: { es: '¡Qué emoción!', en: 'So Exciting!' },
    intro: {
      es: 'Contrarreloj de exclamaciones. El ¡ sale al mantener pulsado el !, igual que el ¿.',
      en: 'A time trial of exclamations. The ! is close to the ? you just practiced.',
    },
    timed: true,
    wpm: 21,
    accuracy: 86,
    es: ['¡Hola, amigo!', '¡Vamos, corre!', '¡Feliz fiesta, Laura!', '¡Mira, un camello!'],
    en: ['Hello, my friend!', 'Come on, run!', 'Happy birthday, Laura!', 'Look, a camel!'],
  },
  {
    key: 'messages',
    title: { es: 'Mensajes con estilo', en: 'Messages with Style' },
    intro: {
      es: 'Un chat bien escrito: mayúsculas, comas y signos. Haz la pausa en el signo, no en las letras.',
      en: 'A well-written chat: capitals, commas and marks. Slow down for the marks, not for the letters.',
    },
    wpm: 22,
    accuracy: 87,
    es: ['Hola, Sara. ¿Ya comiste?', 'Yo llego a las ocho.', '¡Trae agua, hace calor!'],
    en: ['Hi, Sarah. Did you eat?', 'I will be there soon.', 'Bring water, it is hot!'],
  },
  {
    key: 'boss',
    title: { es: 'La Gran Pirámide', en: 'The Great Pyramid' },
    intro: {
      es: '¡El jefe del desierto! Oraciones completas, con todos sus signos y contra el reloj.',
      en: 'The desert boss! Full sentences, with every mark in place and against the clock.',
    },
    wpm: 23,
    accuracy: 87,
    es: ['La arena cubre el camino.', '¿Se atreve alguien a entrar?', 'Leo, el rey, abre la puerta.', '¡Bienvenido a Egipto!'],
    en: ['Sand covers the old road.', 'Who dares to go in?', 'Leo, the king, opens the door.', 'Welcome to Egypt!'],
  },
]);
