import { buildWorld } from './build';

/** Numbers and symbols, on the 123 page */
export const WORLD_6 = buildWorld(6, [
  {
    key: 'digits',
    title: { es: 'La página 123', en: 'The 123 Page' },
    intro: {
      es: 'Los números viven en otra página del teclado. Toca 123 para entrar y ABC para volver. Los espacios también están ahí.',
      en: 'Numbers live on another page of the keyboard. Tap 123 to go in and ABC to come back. The space bar is there too.',
    },
    wpm: 16,
    accuracy: 86,
    es: ['1 2 3 4 5', '6 7 8 9 0', '10 20 35 48', '2026 1990 75'],
    en: ['1 2 3 4 5', '6 7 8 9 0', '10 20 35 48', '2026 1990 75'],
  },
  {
    key: 'mixed',
    title: { es: 'Números y palabras', en: 'Numbers and Words' },
    intro: {
      es: 'Ahora vas y vienes entre las dos páginas. Un pulgar puede cambiar de página mientras el otro se prepara.',
      en: 'Now you go back and forth between both pages. One thumb can switch pages while the other gets ready.',
    },
    wpm: 18,
    accuracy: 86,
    es: ['5 cebras y 12 aves', 'salgo a las 7', 'quedan 30 minutos', 'bus 48, asiento 16'],
    en: ['5 zebras and 12 birds', 'I leave at 7', '30 minutes left', 'bus 48, seat 16'],
  },
  {
    key: 'dates',
    title: { es: 'Horas y fechas', en: 'Times and Dates' },
    intro: {
      es: 'Dos puntos, barra y guion: lo que usas para quedar con alguien.',
      en: 'Colon, slash and hyphen: what you need to make plans with someone.',
    },
    wpm: 17,
    accuracy: 86,
    es: ['8:30 y 14:45', '24/12/2026', 'calle 9, casa 3-B', 'tel. 555-0142'],
    en: ['8:30 and 2:45', '12/24/2026', 'unit 3-B, floor 9', 'call 555-0142'],
  },
  {
    key: 'market',
    title: { es: 'Día de mercado', en: 'Market Day' },
    intro: {
      es: 'Contrarreloj de precios. Si no ves algún símbolo, busca la segunda página: =\\< o #+=.',
      en: 'A time trial of prices. If you cannot find a symbol, look on the second page: =\\< or #+=.',
    },
    timed: true,
    wpm: 17,
    accuracy: 86,
    es: ['$25 y $140', '50% de descuento', '2 + 3 = 5', '(solo hoy) $9'],
    en: ['$25 and $140', '50% off today', '2 + 3 = 5', '(only today) $9'],
  },
  {
    key: 'social',
    title: { es: 'Arrobas y etiquetas', en: 'Handles and Hashtags' },
    intro: {
      es: 'Los símbolos de las redes y los correos. Van pegados a las palabras, sin espacios.',
      en: 'The symbols of social media and email. They stick to the words, with no spaces.',
    },
    wpm: 17,
    accuracy: 86,
    es: ['@zoo #sabana', 'cebra_22 & leo', 'ana@example.com', 'clave: sol#48'],
    en: ['@zoo #savanna', 'zebra_22 & leo', 'ana@example.com', 'code: sun#48'],
  },
  {
    key: 'boss',
    title: { es: 'El Viejo Baobab', en: 'The Old Baobab' },
    intro: {
      es: '¡El jefe de la sabana! Una historia llena de números, contra el reloj.',
      en: 'The savanna boss! A story full of numbers, against the clock.',
    },
    wpm: 20,
    accuracy: 87,
    es: ['A las 6:15 salen 40 cebras.', 'Recorren 120 km en 3 días.', '¿Cuántas llegan? ¡El 100%!', 'El baobab tiene 1500 años.'],
    en: ['At 6:15, 40 zebras set off.', 'They walk 75 miles in 3 days.', 'How many arrive? 100%!', 'The baobab is 1500 years old.'],
  },
]);
