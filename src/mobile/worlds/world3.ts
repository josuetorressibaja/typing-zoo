import { buildWorld } from './build';

/** The bottom row, the letters that are hardest to find and jumps between rows */
export const WORLD_3 = buildWorld(3, [
  {
    key: 'bottom',
    title: { es: 'Fila de abajo', en: 'Bottom Row' },
    intro: {
      es: 'Esta fila queda pegada a la barra espaciadora, y es fácil pulsar un espacio sin querer. Dobla un poco más los pulgares y apunta alto.',
      en: 'This row touches the space bar, so it is easy to hit a space by accident. Bend your thumbs a little more and aim high.',
    },
    wpm: 22,
    accuracy: 87,
    es: ['cabina banco vino', 'cueva buzo bomba', 'nube menta brazo', 'cambio en mayo'],
    en: ['brave cabin vine', 'cube zebra bomb', 'music number', 'maximum cabbage'],
  },
  {
    key: 'bv',
    title: { es: 'B de barco, V de vaca', en: 'B, V and N' },
    intro: {
      es: 'La V es del pulgar izquierdo y la B del derecho, aunque estén juntas. Deja que cada pulgar cuide la suya.',
      en: 'V belongs to your left thumb and B to the right one, even though they touch. Let each thumb look after its own.',
    },
    wpm: 23,
    accuracy: 87,
    es: ['vaca barco vivo', 'nuevo abuelo bravo', 'buena vida', 'vuelve el verbo'],
    en: ['above brave even', 'never been seven', 'visible bundle', 'heaven and berries'],
  },
  {
    key: 'rare',
    title: { es: 'Letras raras', en: 'Rare Letters' },
    intro: {
      es: 'K, W, X, Z y J salen poco, y por eso cuesta encontrarlas. Hoy salen en todas las palabras.',
      en: 'K, W, X, Z and J do not come up often, so they are hard to find. Today they are in every word.',
    },
    wpm: 22,
    accuracy: 86,
    es: ['kiwi taxi zorro', 'extra jazz kilo', 'zapato viejo', 'examen de ajedrez'],
    en: ['next fox jazz', 'quiz box kiwi', 'zero to six', 'extra jumbo waxy'],
  },
  {
    key: 'hops',
    title: { es: 'Saltos de canguro', en: 'Kangaroo Hops' },
    intro: {
      es: 'Contrarreloj de saltos entre la fila de arriba y la de abajo. Mueve solo el pulgar, no toda la mano.',
      en: 'A time trial of hops between the top and bottom rows. Move just your thumb, not your whole hand.',
    },
    timed: true,
    wpm: 24,
    accuracy: 87,
    es: ['once nueve trece', 'tiempo cena verano', 'invierno bien', 'quiero un boleto'],
    en: ['once nice tent', 'power zone brown', 'commit to win', 'bring more ice'],
  },
  {
    key: 'campfire',
    title: { es: 'Junto a la fogata', en: 'By the Campfire' },
    intro: {
      es: 'Frases con todas las letras del teclado. Ya las conoces todas: déjate llevar.',
      en: 'Sentences with letters from all over the keyboard. You know them all by now: just let go.',
    },
    wpm: 25,
    accuracy: 88,
    es: ['el canguro brinca lejos', 'la fogata sigue viva', 'cruzamos el campo seco', 'nos vemos al anochecer'],
    en: ['the kangaroo jumps far', 'the campfire still burns', 'we cross the dry land', 'see you before dark'],
  },
  {
    key: 'boss',
    title: { es: 'La Roca Roja', en: 'The Red Rock' },
    intro: {
      es: '¡El jefe del matorral! Arriba, abajo y a las orillas, sin parar hasta la cima.',
      en: 'The scrubland boss! Up, down and to the edges, with no stops until the top.',
    },
    wpm: 25,
    accuracy: 88,
    es: ['la roca roja brilla al sol', 'el viento mueve el polvo', 'un canguro sube sin miedo', 'y desde arriba ve el mundo'],
    en: ['the red rock glows at noon', 'the wind moves the dust', 'a kangaroo climbs with no fear', 'and sees the world from above'],
  },
]);
