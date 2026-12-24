import { buildWorld } from './build';

/** Secret world: links, passwords and code, typed on a phone */
export const WORLD_10 = buildWorld(10, [
  {
    key: 'links',
    title: { es: 'Correos y enlaces', en: 'Emails and Links' },
    intro: {
      es: '¡Encontraste el mundo secreto! Tux escribe correos y enlaces, que no llevan espacios ni tildes.',
      en: 'You found the secret world! Tux types emails and links, which have no spaces or accents.',
    },
    wpm: 18,
    accuracy: 87,
    es: ['tux@example.com', 'www.example.com/zoo', 'https://example.com'],
    en: ['tux@example.com', 'www.example.com/zoo', 'https://example.com'],
  },
  {
    key: 'passwords',
    title: { es: 'Contraseñas', en: 'Passwords' },
    intro: {
      es: 'Mayúsculas, números y símbolos mezclados, como en una buena contraseña. Son inventadas: no las uses de verdad.',
      en: 'Capitals, numbers and symbols mixed, like in a good password. These are made up: do not use them for real.',
    },
    wpm: 16,
    accuracy: 86,
    es: ['HieloAzul7 tux_2026', 'P1ngu1no! Zoo#10', 'clave_secreta_48'],
    en: ['BlueIce7 tux_2026', 'P3ngu1n! Zoo#10', 'secret_key_48'],
  },
  {
    key: 'terminal',
    title: { es: 'La terminal', en: 'The Terminal' },
    intro: {
      es: 'Comandos de verdad, de los que usa Tux en su compu. La barra y el guion están en la página 123.',
      en: 'Real commands, the kind Tux uses on a computer. The slash and the hyphen are on the 123 page.',
    },
    wpm: 18,
    accuracy: 87,
    es: ['ls -la', 'cd /home/tux', 'cat hielo.txt', 'mkdir iglu'],
    en: ['ls -la', 'cd /home/tux', 'cat ice.txt', 'mkdir igloo'],
  },
  {
    key: 'code',
    title: { es: 'Código en el hielo', en: 'Code on Ice' },
    intro: {
      es: 'Contrarreloj de código. Las llaves { } suelen estar en la segunda página de símbolos.',
      en: 'A time trial of code. The { } braces are usually on the second page of symbols.',
    },
    timed: true,
    wpm: 16,
    accuracy: 86,
    es: ['let peces = 3;', 'if (frio) { nadar(); }', 'print("hola, Tux")'],
    en: ['let fish = 3;', 'if (cold) { swim(); }', 'print("hello, Tux")'],
  },
  {
    key: 'boss',
    title: { es: 'El Servidor de Hielo', en: 'The Ice Server' },
    intro: {
      es: '¡El último jefe de todos! Conéctate, guarda los cambios y despídete.',
      en: 'The very last boss! Log in, save your changes and say goodbye.',
    },
    wpm: 18,
    accuracy: 87,
    es: ['ssh tux@example.com', 'cd zoo && ls', 'git commit -m "fin"', 'echo "¡Adiós, mundo!"'],
    en: ['ssh tux@example.com', 'cd zoo && ls', 'git commit -m "the end"', 'echo "Goodbye, world!"'],
  },
]);
