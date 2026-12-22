import { AnimalId, BiomeId, KeyboardLayoutId, Language, Lesson, LessonCategory, StageMode, WorldId } from '../types';

export interface WorldInfo {
  biome: BiomeId;
  /** The companion who lives in this world */
  animal: AnimalId;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  color: string;
  /** Hidden on the map until the world before it is cleared */
  secret?: boolean;
}

export const WORLD_IDS: WorldId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** The last world of the main game. Clearing it finishes the game and reveals the secret Arctic. */
export const FINAL_WORLD: WorldId = 9;

export const WORLD_INFO: Record<WorldId, WorldInfo> = {
  1: {
    biome: 'backyard',
    animal: 'turtle',
    name: { es: 'Patio de Casa', en: 'Backyard' },
    subtitle: { es: 'Fila guía con la Tortuga', en: 'Home row with the Turtle' },
    color: '#5cb85c',
  },
  2: {
    biome: 'jungle',
    animal: 'toucan',
    name: { es: 'Selva Tropical', en: 'Tropical Jungle' },
    subtitle: { es: 'Fila superior con el Tucán', en: 'Top row with the Toucan' },
    color: '#2a9d8f',
  },
  3: {
    biome: 'scrubland',
    animal: 'kangaroo',
    name: { es: 'Matorral', en: 'Outback Scrubland' },
    subtitle: { es: 'Fila inferior con el Canguro', en: 'Bottom row with the Kangaroo' },
    color: '#b8863b',
  },
  4: {
    biome: 'desert',
    animal: 'lion',
    name: { es: 'Desierto Egipcio', en: 'Egyptian Desert' },
    subtitle: { es: 'Mayúsculas y signos con el León', en: 'Capitals and punctuation with the Lion' },
    color: '#d9a441',
  },
  5: {
    biome: 'tundra',
    animal: 'owl',
    name: { es: 'Tundra Nocturna', en: 'Night Tundra' },
    subtitle: { es: 'Tildes, comillas y guiones con el Búho', en: 'Accents, quotes and hyphens with the Owl' },
    color: '#6a6ab8',
  },
  6: {
    biome: 'savanna',
    animal: 'zebra',
    name: { es: 'Sabana', en: 'Savanna' },
    subtitle: { es: 'Números y símbolos con la Cebra', en: 'Numbers and symbols with the Zebra' },
    color: '#c9a227',
  },
  7: {
    biome: 'swamp',
    animal: 'crocodile',
    name: { es: 'Pantano', en: 'Swamp' },
    subtitle: { es: 'Sílabas y palabras frecuentes con el Cocodrilo', en: 'Letter pairs and common words with the Crocodile' },
    color: '#5f7f3a',
  },
  8: {
    biome: 'forest',
    animal: 'bear',
    name: { es: 'Bosque', en: 'Forest' },
    subtitle: { es: 'Ritmo y frases con el Oso', en: 'Rhythm and sentences with the Bear' },
    color: '#3a8f4a',
  },
  9: {
    biome: 'river',
    animal: 'hippo',
    name: { es: 'Río y Estanque', en: 'River & Pond' },
    subtitle: { es: 'Textos largos y velocidad con el Hipopótamo', en: 'Long texts and speed with the Hippo' },
    color: '#3b82c4',
  },
  10: {
    biome: 'arctic',
    animal: 'penguin',
    name: { es: 'Ártico Secreto', en: 'Secret Arctic' },
    subtitle: { es: 'Comandos y código con Tux', en: 'Commands and code with Tux' },
    color: '#4aa3c9',
    secret: true,
  },
};

interface StageDraft {
  id: string;
  world: WorldId;
  stageMode: StageMode;
  category: LessonCategory;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  intro?: Record<Language, string>;
  introEnUs?: Record<Language, string>;
  targetKeys: string[];
  newKeys: string[];
  targetWpm: number;
  minAccuracy: number;
  timeLimitSec: number;
  xpReward: number;
  exercises: Record<Language, string[]>;
  accentsOptional?: boolean;
  layoutNewKeys?: { es: string[]; en: string[] };
  textByLayout?: boolean;
}

const HOME = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ'];
const VOWELS = ['a', 'e', 'i', 'o', 'u'];
const COMMON = ['a', 'e', 'i', 'o', 'u', 's', 'r', 'n', 'l', 'd', 'c', 't'];

/** Same text in both course languages (keyboard drills and code) */
const both = (...lines: string[]) => ({ es: lines, en: lines });

const STAGES: StageDraft[] = [
  // ==================== WORLD 1: BACKYARD (Turtle) ====================
  {
    id: 'hr-1-fj',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'Puerta del Jardín: F y J', en: 'Garden Gate: F & J' },
    subtitle: {
      es: 'Siente las marcas en F y J para empezar la aventura en el patio',
      en: 'Feel the bumps on F and J to start your backyard adventure',
    },
    intro: {
      es: 'Aquí empieza todo. Pon los índices sobre F y J: las dos teclas tienen una rayita que se siente con el dedo, así las encuentras sin mirar. Escribe despacio y usa el pulgar para el espacio.',
      en: 'This is where it all starts. Rest your index fingers on F and J: both keys have a small ridge you can feel, so you can find them without looking. Go slowly and use your thumb for the space.',
    },
    targetKeys: ['f', 'j', ' '],
    newKeys: ['f', 'j'],
    targetWpm: 16,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 100,
    exercises: both(
      'fff jjj fjf jfj ff jj fj jf fff jjj fjf jfj ff jj fjf',
      'fj jf ffj jjf fjj jff fjf jfj fjfj jfjf fff jjj fj jf'
    ),
  },
  {
    id: 'hr-2-dk',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'La Regadera: D y K', en: 'Watering Can: D & K' },
    subtitle: {
      es: 'Solo D y K: los dedos medios aprenden su lugar',
      en: 'Only D and K: your middle fingers learn their spot',
    },
    intro: {
      es: 'Ahora les toca a los dedos medios, que descansan justo al lado de los índices. Pulsa D y K sin levantar los índices de F y J: ellos te dicen dónde estás.',
      en: "Now it's your middle fingers' turn: they rest right next to your index fingers. Press D and K without lifting your index fingers off F and J, since those tell you where you are.",
    },
    targetKeys: ['d', 'k', ' '],
    newKeys: ['d', 'k'],
    targetWpm: 17,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 110,
    exercises: both(
      'ddd kkk dkd kdk dd kk dk kd ddd kkk dkd kdk dk kd',
      'dk kd ddk kkd dkk kdd dkd kdk dkdk kdkd ddd kkk dk kd'
    ),
  },
  {
    id: 'hr-fjdk',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'Semillero: F, J, D y K', en: 'Seed Tray: F, J, D & K' },
    subtitle: {
      es: 'Junta índices y dedos medios al paso tranquilo de la tortuga',
      en: 'Join index and middle fingers at the steady pace of the turtle',
    },
    intro: {
      es: 'Juntas las cuatro teclas que ya conoces. No hay nada nuevo: el reto es cambiar de dedo sin dudar y sin mirar el teclado.',
      en: 'You combine the four keys you already know. Nothing is new here: the challenge is switching fingers without hesitating or looking at the keyboard.',
    },
    targetKeys: ['f', 'j', 'd', 'k', ' '],
    newKeys: [],
    targetWpm: 18,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 120,
    exercises: both(
      'fd jk df kj fdf jkj dfd kjk fjdk dkfj ddf kkj df jk',
      'fjd kdf jfk dkj dfjk kjfd ddkf jjfd fkjd dfkj fjdk'
    ),
  },
  {
    id: 'hr-3-sl',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'El Césped: S y L', en: 'The Lawn: S & L' },
    subtitle: {
      es: 'Solo S y L: los anulares aprenden su lugar',
      en: 'Only S and L: your ring fingers learn their spot',
    },
    intro: {
      es: 'Los anulares entran en juego con S y L. Son dedos menos ágiles, así que al principio cuesta un poco. Aquí van solos y sin reloj: tómate tu tiempo y deja los demás dedos en su sitio.',
      en: 'Your ring fingers join in with S and L. They are less nimble, so it feels a bit hard at first. Here they go alone and with no clock: take your time and keep your other fingers in place.',
    },
    targetKeys: ['s', 'l', ' '],
    newKeys: ['s', 'l'],
    targetWpm: 18,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 130,
    exercises: both(
      'sss lll sls lsl ss ll sl ls sss lll sls lsl sl ls',
      'ls sl ssl lls sll lss sls lsl slsl lsls sss lll sl ls'
    ),
  },
  {
    id: 'hr-fjdksl',
    world: 1,
    stageMode: 'time-trial',
    category: 'home-row',
    title: { es: 'Carrera en el Césped: Seis Teclas', en: 'Lawn Dash: Six Keys' },
    subtitle: {
      es: '¡Cruza el césped con seis dedos antes de que el reloj llegue a 00:00!',
      en: 'Cross the lawn with six fingers before the timer hits 00:00!',
    },
    intro: {
      es: 'Juntas S y L con las cuatro teclas de antes. No hay teclas nuevas, pero sí tu primer reloj: termina el texto antes de que llegue a 00:00. Hay tiempo de sobra, así que no corras.',
      en: 'You combine S and L with the four keys from before. There are no new keys, but this is your first timed stage: finish the text before the clock hits 00:00. There is plenty of time, so do not rush.',
    },
    targetKeys: ['s', 'l', 'd', 'k', 'f', 'j', ' '],
    newKeys: [],
    targetWpm: 19,
    minAccuracy: 88,
    timeLimitSec: 80,
    xpReward: 140,
    exercises: both(
      'sd lk ds kl sds lkl fs jl sdf lkj fds jkl sfs ljl',
      'sdf jkl fds lkj sldk kdls fls dkl sjd lfk sdfj jklf'
    ),
  },
  {
    id: 'hr-4-an',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'El Huerto: A y Ñ / ;', en: 'Veggie Patch: A & Ñ / ;' },
    subtitle: {
      es: 'Completa la fila guía según la distribución de tu teclado',
      en: 'Complete the 8-finger home row for your keyboard layout',
    },
    intro: {
      es: 'Los meñiques completan la fila guía con A y Ñ. Con esto tus ocho dedos ya tienen su lugar. Primero las practicas solas y luego escribes tus primeras palabras reales.',
      en: 'Your pinkies complete the home row with A and Ñ. Now all eight fingers have their place. You practice them alone first, and then type your first real words.',
    },
    introEnUs: {
      es: 'Los meñiques completan la fila guía con A y punto y coma. Con esto tus ocho dedos ya tienen su lugar. Primero las practicas solas y luego escribes tus primeras palabras reales.',
      en: 'Your pinkies complete the home row with A and the semicolon. Now all eight fingers have their place. You practice them alone first, and then type your first real words.',
    },
    targetKeys: ['a', 'ñ', ';', 's', 'd', 'f', 'j', 'k', 'l'],
    newKeys: ['a', 'ñ'],
    layoutNewKeys: { es: ['a', 'ñ'], en: ['a', ';'] },
    textByLayout: true,
    targetWpm: 22,
    minAccuracy: 90,
    timeLimitSec: 55,
    xpReward: 150,
    exercises: {
      es: ['aaa ñññ aña ñañ aa ññ añ ña asa lal ala sas asdf jklñ', 'ala sal las sala dada fala saña daña la sala las alas'],
      en: ['aaa ;;; a;a ;a; aa ;; a; ;a asa lal ala sas asdf jkl;', 'all sad lad ask dad fall salad a lad; all fall; ask dad;'],
    },
  },
  {
    id: 'hr-5-gh',
    world: 1,
    stageMode: 'boss',
    category: 'home-row',
    title: { es: 'La Casa de la Tortuga: G y H', en: 'Turtle House Boss: G & H' },
    subtitle: {
      es: '¡Gana contrarreloj para desbloquear la Selva y al Tucán!',
      en: 'Beat the timer to unlock the Jungle and the Toucan!',
    },
    intro: {
      es: 'El primer jefe suma G y H, en el centro del teclado. Los índices se estiran hacia adentro para pulsarlas y vuelven a F y J. Tienes que terminar toda la fila guía antes de que se acabe el tiempo.',
      en: 'The first boss adds G and H, in the middle of the keyboard. Your index fingers stretch inward to press them and go back to F and J. Finish the whole home row before time runs out.',
    },
    targetKeys: HOME,
    newKeys: ['g', 'h'],
    targetWpm: 24,
    minAccuracy: 90,
    timeLimitSec: 65,
    xpReward: 220,
    exercises: {
      es: ['fgf jhj gala hada haga halaga daga gafa halla la saga', 'la hada halaga la gala haga la saga hasta hallar la gafa'],
      en: ['fgf jhj glad half hash flag dash shag a glad lad had half', 'a glad lad has half a flask; dad had a sash and a flag'],
    },
  },

  // ==================== WORLD 2: TROPICAL JUNGLE (Toucan) ====================
  {
    id: 'tr-1-ei',
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Copa Esmeralda: E e I', en: 'Emerald Canopy: E & I' },
    subtitle: {
      es: 'Vuela con los dedos medios hacia las ramas altas E e I',
      en: 'Fly up with your middle fingers to the high branches E and I',
    },
    intro: {
      es: 'Empiezas a subir a la fila de arriba. Los dedos medios alcanzan la E y la I, y después de cada pulsación vuelven a D y K. Con dos vocales más ya salen muchas palabras.',
      en: 'You start climbing to the top row. Your middle fingers reach E and I, and go back to D and K after each press. Two more vowels open up a lot of words.',
    },
    targetKeys: ['e', 'i', ...HOME],
    newKeys: ['e', 'i'],
    targetWpm: 25,
    minAccuracy: 90,
    timeLimitSec: 55,
    xpReward: 170,
    exercises: {
      es: ['ded kik isla idea fiel seda leal jefe silla niña eje', 'el jefe pide seis sillas lilas en esa isla ideal fiel'],
      en: ['ded kik side life like file sail slide field kids idea', 'she likes life inside a seaside field beside high hills'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-2-ru',
    world: 2,
    stageMode: 'time-trial',
    category: 'top-row',
    title: { es: 'Lianas Veloces: R y U', en: 'Vine Swing Sprint: R & U' },
    subtitle: {
      es: '¡Contrarreloj en la selva! Conecta R y U antes de 00:00',
      en: 'Jungle time trial! Swing across R and U before 00:00',
    },
    intro: {
      es: 'Los índices suben a la R y la U, que quedan casi encima de F y J. Es un movimiento corto: no hace falta mover toda la mano. Este nivel es contrarreloj.',
      en: "Your index fingers go up to R and U, which sit almost right above F and J. It's a short move, so there's no need to shift your whole hand. This stage is timed.",
    },
    targetKeys: ['r', 'u', 'e', 'i', ...HOME],
    newKeys: ['r', 'u'],
    targetWpm: 26,
    minAccuracy: 91,
    timeLimitSec: 60,
    xpReward: 190,
    exercises: {
      es: ['frf juj risa ruta sur usar girar fluir furia aire libre', 'el surfista gira libre en la ruta segura del sur rural'],
      en: ['frf juj sure fire rule user fur rush guard true guide', 'fresh air rushes around rural ridges during sunrise hours'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-3-wo',
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Cascada del Tucán: W y O', en: 'Toucan Waterfall: W & O' },
    subtitle: {
      es: 'Suma O y W manteniendo las muñecas relajadas',
      en: 'Add O and W while keeping your wrists level and relaxed',
    },
    intro: {
      es: 'Los anulares suben a la W y la O. La O aparece en muchísimas palabras, así que vale la pena fijarla bien. Mantén las muñecas relajadas y mueve solo el dedo.',
      en: "Your ring fingers go up to W and O. O shows up in a huge number of words, so it's worth getting right. Keep your wrists relaxed and let only the finger move.",
    },
    targetKeys: ['w', 'o', 'r', 'u', 'e', 'i', ...HOME],
    newKeys: ['w', 'o'],
    targetWpm: 27,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 200,
    exercises: {
      es: ['sws lol oro oso todo foro solo kiwi web show ocho sol', 'todo el oro rojo brilla hoy junto al faro hermoso del sol'],
      en: ['sws lol word work world flow slow grow window wise owl', 'two wise owls follow slow winds across old wooden floors'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-ty',
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Ramas Altas: T y Y', en: 'High Branches: T & Y' },
    subtitle: {
      es: 'Estira los índices en diagonal hacia T y Y, y vuelve a F y J',
      en: 'Stretch your index fingers diagonally up to T and Y, then back to F and J',
    },
    intro: {
      es: 'La T y la Y están en el centro de la fila de arriba. Los índices se estiran en diagonal para alcanzarlas: es el movimiento más largo hasta ahora. Vuelve siempre a F y J.',
      en: 'T and Y are in the middle of the top row. Your index fingers stretch diagonally to reach them, the longest move so far. Always come back to F and J.',
    },
    targetKeys: ['t', 'y', 'w', 'o', 'r', 'u', 'e', 'i', ...HOME],
    newKeys: ['t', 'y'],
    targetWpm: 27,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 205,
    exercises: {
      es: ['ftf jyj tía yate tuyo tarta yeso tierra suyo hoy todo', 'ya tiro la tarta de fresa; tu tortuga ya salta del sofa'],
      en: ['ftf jyj type they try yard tidy toy year stay today', 'they say the tired toy is at the yard; try it today'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-qp',
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Picos del Tucán: Q y P', en: 'Toucan Peaks: Q & P' },
    subtitle: {
      es: 'Los meñiques suben a Q y P sin mover la mano',
      en: 'Your pinkies reach up to Q and P without moving the hand',
    },
    intro: {
      es: 'Los meñiques suben a las esquinas: Q y P. Son los dedos más débiles, así que ve con calma y procura que los demás dedos no se muevan de su lugar.',
      en: 'Your pinkies go up to the corners: Q and P. They are your weakest fingers, so take it easy and try to keep the other fingers in place.',
    },
    targetKeys: ['q', 'p', 't', 'y', 'w', 'o', 'r', 'u', 'e', 'i', ...HOME],
    newKeys: ['q', 'p'],
    targetWpm: 28,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 215,
    exercises: {
      es: ['aqa apa que papa pero quiero pie poquito pelota parque', 'quiero que la papaya del patio esté lista para la fiesta'],
      en: ['aqa apa quit pet quote paper quiet pop equip sport', 'a quiet parrot sat up top; he waits for a pear or a pie'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-4-qpty',
    world: 2,
    stageMode: 'boss',
    category: 'top-row',
    title: { es: 'Templo de la Selva: toda la fila superior', en: 'Jungle Temple Boss: The Whole Top Row' },
    subtitle: {
      es: '¡Supera el Templo para desbloquear el Matorral y al Canguro!',
      en: 'Beat the Temple to unlock the Scrubland and the Kangaroo!',
    },
    intro: {
      es: 'El jefe de la Selva mezcla toda la fila superior con la fila guía. No hay teclas nuevas: gana quien sube y vuelve a la posición base sin perder el ritmo, y antes de que se acabe el tiempo.',
      en: 'The Jungle boss mixes the whole top row with the home row. There are no new keys: you win by reaching up and coming back to base without losing the beat, before time runs out.',
    },
    targetKeys: ['q', 'p', 't', 'y', 'w', 'e', 'r', 'u', 'i', 'o'],
    newKeys: [],
    targetWpm: 29,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 260,
    exercises: {
      es: ['que por tipo arte patio parque poquito puerta abierta hoy', 'aquel pequeño parque tiene puertas abiertas para ti hoy'],
      en: ['quit type quiet party power quote pretty pathways tall', 'pretty quiet pathways take people past tall pine trees'],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 3: OUTBACK SCRUBLAND (Kangaroo) ====================
  {
    id: 'br-1-vmbn',
    world: 3,
    stageMode: 'standard',
    category: 'bottom-row',
    title: { es: 'Arbustos del Canguro: V y M', en: 'Kangaroo Bushes: V & M' },
    subtitle: {
      es: 'Baja los índices en línea recta hacia V y M',
      en: 'Drop your index fingers straight down to V and M',
    },
    intro: {
      es: 'Bajas a la fila inferior. Los índices llegan a la V y la M doblándose un poco hacia ti, y luego vuelven a F y J. Mueve el dedo, no la muñeca.',
      en: 'You move down to the bottom row. Your index fingers reach V and M by curling slightly toward you, then return to F and J. Move the finger, not the wrist.',
    },
    targetKeys: ['v', 'm', ...COMMON],
    newKeys: ['v', 'm'],
    targetWpm: 29,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 220,
    exercises: {
      es: ['fvf jmj mira vamos mes vida mover ver mismo verde ama', 'mi amiga va a ver el mar verde de mayo y se mueve rapido'],
      en: ['fvf jmj move vote mile very more mild vast home dream', 'my mom moves over to the dim valley for some more milk'],
    },
  },
  {
    id: 'br-bn',
    world: 3,
    stageMode: 'standard',
    category: 'bottom-row',
    title: { es: 'Matorral Bajo: B y N', en: 'Low Scrub: B & N' },
    subtitle: {
      es: 'Estira los índices en diagonal hacia B y N',
      en: 'Stretch your index fingers diagonally down to B and N',
    },
    intro: {
      es: 'La B y la N están en el centro de la fila inferior. Los índices se estiran hacia adentro y hacia abajo. La B es la más lejana, así que dale tiempo al índice izquierdo.',
      en: 'B and N are in the middle of the bottom row. Your index fingers stretch inward and down. B is the farthest one, so give your left index finger time.',
    },
    targetKeys: ['b', 'n', 'v', 'm', ...COMMON],
    newKeys: ['b', 'n'],
    targetWpm: 30,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 230,
    exercises: {
      es: ['fbf jnj bien nube nombre bueno banana nada boina ni no', 'un buen viento mueve nubes bonitas sobre el monte verde'],
      en: ['fbf jnj band bean noon bone brown nine been new bin', 'a brown bunny jumps in the new barn by the bend'],
    },
  },
  {
    id: 'br-c-comma',
    world: 3,
    stageMode: 'standard',
    category: 'bottom-row',
    title: { es: 'Piedras Rojas: C y coma', en: 'Red Stones: C & Comma' },
    subtitle: {
      es: 'Los dedos medios bajan hacia la C y la coma',
      en: 'Your middle fingers drop down to C and the comma',
    },
    intro: {
      es: 'Los dedos medios bajan a la C y a la coma. Es tu primer signo de puntuación: se escribe pegada a la palabra, y el espacio va después.',
      en: "Your middle fingers drop to C and the comma. It's your first punctuation mark: type it right after the word, and then the space.",
    },
    targetKeys: ['c', ',', 'b', 'n', 'v', 'm', ...COMMON],
    newKeys: ['c', ','],
    targetWpm: 30,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 235,
    exercises: {
      es: ['dcd k,k casa, cama, cielo, poco, cinco, cuento, cerca,', 'cada canguro come cosas buenas, camina un poco, y descansa'],
      en: ['dcd k,k cat, cub, nice, once, clean, cover, cool,', 'the camel can count, cook, clean, and come back at once'],
    },
  },
  {
    id: 'br-2-cxz',
    world: 3,
    stageMode: 'time-trial',
    category: 'bottom-row',
    title: { es: 'Salto entre Rocas: X y punto', en: 'Rock Hop Dash: X & Period' },
    subtitle: {
      es: '¡Los anulares bajan a la X y al punto antes de que se agote el reloj!',
      en: 'Ring fingers drop to X and the period before the timer runs out!',
    },
    intro: {
      es: 'Los anulares bajan a la X y al punto. La X se usa poco, pero el punto cierra todas las frases. Este nivel es contrarreloj: precisión primero, velocidad después.',
      en: 'Your ring fingers drop to X and the period. X is rare, but the period ends every sentence. This stage is timed: accuracy first, speed second.',
    },
    targetKeys: ['x', '.', 'c', ',', ...COMMON],
    newKeys: ['x', '.'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 240,
    exercises: {
      es: ['sxs l.l éxito. extra. examen. texto. mixto. sexto. exacto.', 'el canguro exige un examen extra. todo sale exacto.'],
      en: ['sxs l.l six. box. next. text. relax. extra. exit. fox.', 'the fox fixed the box. six extra boxes are next.'],
    },
    accentsOptional: true,
  },
  {
    id: 'br-z',
    world: 3,
    stageMode: 'standard',
    category: 'bottom-row',
    title: { es: 'Dunas del Canguro: Z', en: 'Kangaroo Dunes: Z' },
    subtitle: {
      es: 'El meñique izquierdo baja a la Z y vuelve a la A',
      en: 'Your left pinky drops down to Z and back to A',
    },
    intro: {
      es: 'El meñique izquierdo baja a la Z, la última letra que te faltaba. Es un movimiento incómodo al principio: hazlo despacio y vuelve a la A.',
      en: 'Your left pinky drops to Z, the last letter you were missing. It feels awkward at first, so do it slowly and return to A.',
    },
    targetKeys: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.'],
    newKeys: ['z'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 255,
    exercises: {
      es: ['aza zzz zona azul luz paz zorro pez arroz lazo mezcla', 'el zorro azul cruza la zona de arena, y el pez nada en paz.'],
      en: ['aza zzz zoo zero zone zip lazy size maze buzz prize', 'the lazy zebra zips past the zoo, and the bees buzz.'],
    },
    accentsOptional: true,
  },
  {
    id: 'br-3-rock',
    world: 3,
    stageMode: 'boss',
    category: 'bottom-row',
    title: { es: 'Gran Roca Roja: todo el alfabeto', en: 'Great Red Rock: The Whole Alphabet' },
    subtitle: {
      es: '¡Supera la Gran Roca para desbloquear el Desierto Egipcio y al León!',
      en: 'Beat the Great Rock to unlock the Egyptian Desert and the Lion!',
    },
    intro: {
      es: 'Ya conoces todas las letras, y este jefe las pone juntas en frases completas. Las tres filas se mezclan todo el tiempo: vuelve a la fila guía después de cada salto y vigila el reloj.',
      en: 'You know every letter now, and this boss puts them together in full sentences. All three rows mix constantly: return to the home row after each hop and watch the clock.',
    },
    targetKeys: [...COMMON, 'v', 'b', 'n', 'm', 'c', 'x', 'z'],
    newKeys: [],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 280,
    exercises: {
      es: [
        'el viejo canguro salta sobre la gran roca roja buscando agua fresca',
        'cada zorro y pez juega bajo el sol mientras el viento sopla',
      ],
      en: [
        'the quick brown fox jumps over the lazy kangaroo by the red rock',
        'five boxing wizards jump quickly across the dry scrub',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 4: EGYPTIAN DESERT (Lion) ====================
  {
    id: 'cp-1-shift',
    world: 4,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Oasis del Nilo: Shift derecho', en: 'Nile Oasis: Right Shift' },
    subtitle: {
      es: 'Mayúsculas de la mano izquierda: el meñique derecho sostiene Shift',
      en: 'Left-hand capitals: your right pinky holds Shift',
    },
    intro: {
      es: 'Llegan las mayúsculas. La regla es usar la mano contraria: si la letra es de la mano izquierda, el meñique derecho sostiene Shift. Primero baja Shift, luego pulsa la letra y suelta las dos.',
      en: 'Capitals are here. The rule is to use the opposite hand: when the letter belongs to your left hand, your right pinky holds Shift. Press Shift first, then the letter, and release both.',
    },
    targetKeys: ['A', 'S', 'D', 'F', 'G', 'E', 'R', 'T', 'C', 'V', 'B'],
    newKeys: ['Shift'],
    targetWpm: 29,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 250,
    exercises: {
      es: ['Ana Sara Dora Fede Gabi Eva Rosa Tere Carla Vera Beto', 'Sara y Tere van con Ana a Cartago; Eva y Beto, a Granada.'],
      en: ['Ana Sara Dave Fred Gabe Eva Rosa Ted Carl Vera Bea', 'Sara and Ted take Ana to Denver; Eva and Bea go to Boston.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-shift-left',
    world: 4,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Palmeras: Shift izquierdo', en: 'Palm Grove: Left Shift' },
    subtitle: {
      es: 'Mayúsculas de la mano derecha: el meñique izquierdo sostiene Shift',
      en: 'Right-hand capitals: your left pinky holds Shift',
    },
    intro: {
      es: 'Ahora al revés: las letras de la mano derecha llevan el Shift izquierdo, que se sostiene con el meñique izquierdo. Así ninguna mano tiene que hacer dos cosas a la vez.',
      en: 'Now the other way around: right-hand letters use the left Shift, held by your left pinky. That way neither hand has to do two things at once.',
    },
    targetKeys: ['J', 'K', 'L', 'H', 'N', 'M', 'U', 'I', 'O', 'P', 'Y'],
    newKeys: [],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 255,
    exercises: {
      es: ['Juan Luis Hugo Nico Mario Inés Olga Pablo Yoli Karla', 'Luis y Olga viajan de Lima a Panamá; Mario y Nico, a Uruguay.'],
      en: ['John Luke Hugo Nick Mary Ian Olga Paul Yoko Kim', 'Luke and Olga fly from Lima to Paris; Mary and Nick go to Oslo.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-3-names',
    world: 4,
    stageMode: 'time-trial',
    category: 'capitals-punctuation',
    title: { es: 'Caravana Veloz: nombres propios', en: 'Caravan Dash: Proper Names' },
    subtitle: {
      es: '¡Lleva la caravana al Nilo escribiendo cada nombre con mayúscula!',
      en: 'Race the caravan to the Nile, capitalizing every name!',
    },
    intro: {
      es: 'Practicas las dos teclas Shift con nombres de personas y lugares. Cada nombre te hace decidir qué mano sostiene Shift, y todo contra el reloj.',
      en: 'You practice both Shift keys with names of people and places. Every name makes you decide which hand holds Shift, all against the clock.',
    },
    targetKeys: ['C', 'R', 'N', 'E', 'L', 'A', 'O', 'S', 'T'],
    newKeys: [],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 280,
    exercises: {
      es: ['Cleopatra, Ramsés y Nefertiti viajan de El Cairo a Luxor.', 'Ana y Omar cruzan el Nilo con Leo, Sara y Tomás.'],
      en: ['Cleopatra, Ramses and Nefertiti travel from Cairo to Luxor.', 'Ana and Omar cross the Nile with Leo, Sara and Tom.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-colon',
    world: 4,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Mapa del Tesoro: dos puntos', en: 'Treasure Map: Colon' },
    subtitle: {
      es: 'Los dos puntos abren listas, avisos y consejos',
      en: 'The colon opens lists, notes and tips',
    },
    intro: {
      es: 'Aprendes los dos puntos, que se escriben con Shift. Sirven para abrir una lista, una nota o un consejo. Van pegados a la palabra anterior y llevan un espacio después.',
      en: 'You learn the colon, which is typed with Shift. It opens a list, a note or a tip. It goes right after the previous word, followed by a space.',
    },
    targetKeys: [':', '.', ','],
    newKeys: [':'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 265,
    exercises: {
      es: ['Lista: agua, dátiles, mapa y sombrero. Salida: al amanecer.', 'Nota: el león duerme de día. Consejo: camina sin ruido.'],
      en: ['List: water, dates, a map and a hat. Leave: at sunrise.', 'Note: the lion sleeps by day. Tip: walk without a sound.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-2-marks',
    world: 4,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Jeroglíficos: ¿?, ¡! y ;', en: 'Hieroglyphs: ?, ! and ;' },
    subtitle: {
      es: 'Pregunta, exclama y separa ideas como un escriba del Nilo',
      en: 'Ask, exclaim and split ideas like a scribe of the Nile',
    },
    intro: {
      es: 'Preguntas, exclamaciones y punto y coma. Fíjate abajo cuáles llevan Shift en tu teclado. Son signos que se usan menos, así que está bien ir más lento al llegar a ellos.',
      en: "Question marks, exclamation marks and semicolons. Check below which ones need Shift on your keyboard. They come up less often, so it's fine to slow down when you reach one.",
    },
    targetKeys: ['?', '!', ';', ',', '.'],
    newKeys: ['?', '!', ';'],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 260,
    exercises: {
      es: ['¿Dónde está el león? ¡En el oasis! Bebe agua; luego descansa.', '¿Quién escribió esto? ¡Un escriba! Usa tinta; nunca prisa.'],
      en: ['Where is the lion? At the oasis! It drinks; then it rests.', 'Who wrote this? A scribe! Use ink; never rush.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-4-pyramid',
    world: 4,
    stageMode: 'boss',
    category: 'capitals-punctuation',
    title: { es: 'Gran Pirámide del León', en: "Lion's Great Pyramid" },
    subtitle: {
      es: '¡Supera la Pirámide para desbloquear la Tundra Nocturna y al Búho!',
      en: 'Beat the Pyramid to unlock the Night Tundra and the Owl!',
    },
    intro: {
      es: 'El jefe del Desierto junta mayúsculas y todos los signos que aprendiste. Lee la frase con sus pausas: te ayuda a anticipar cada signo antes de llegar a él. Termina antes de 00:00.',
      en: 'The Desert boss brings together capitals and every mark you have learned. Read the sentence with its pauses: it helps you see each mark coming. Finish before 00:00.',
    },
    targetKeys: ['?', '!', ';', ':', ',', '.', 'E', 'G', 'P'],
    newKeys: [],
    targetWpm: 33,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 320,
    exercises: {
      es: [
        'El León Dorado guarda la Gran Pirámide: ¿podrás entrar? ¡Escribe sin miedo!',
        'Cada Faraón dejó su nombre en piedra; hoy tú dejas el tuyo.',
      ],
      en: [
        'The Golden Lion guards the Great Pyramid: can you get in? Type without fear!',
        'Every Pharaoh carved a name in stone; today you write yours.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 5: NIGHT TUNDRA (Owl) ====================
  {
    id: 'ac-1-tildes',
    world: 5,
    stageMode: 'standard',
    category: 'accents-special',
    title: { es: 'Luna Helada: á y é', en: 'Frozen Moon: Accents I' },
    subtitle: {
      es: 'Pulsa la tecla de tilde y luego la vocal: primero á y é',
      en: 'The accent key and then the vowel on Spanish keyboards; apostrophes on English ones',
    },
    intro: {
      es: 'La tilde se escribe en dos toques: primero la tecla de tilde y después la vocal. Al pulsar la tilde no aparece nada, y es normal: está esperando la letra. Empiezas con á y é.',
      en: "An accent takes two taps: first the accent key, then the vowel. Nothing shows up after the first tap, and that's normal: it's waiting for the letter. You start with á and é.",
    },
    introEnUs: {
      es: 'En el teclado inglés practicas el apóstrofo, que está junto a la fila guía. El meñique derecho se estira hacia un lado para pulsarlo, sin Shift.',
      en: 'On an English keyboard you practice the apostrophe, right next to the home row. Your right pinky stretches sideways to press it, without Shift.',
    },
    targetKeys: ['á', 'é'],
    newKeys: ['´', 'á', 'é'],
    layoutNewKeys: { es: ['´', 'á', 'é'], en: ["'"] },
    textByLayout: true,
    targetWpm: 29,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 300,
    exercises: {
      es: ['café mamá papá está también bebé sofá allá jamás después', 'Mamá está aquí también; papá vendrá después del café.'],
      en: ["don't can't it's I'm you're we'll that's let's she's", "Don't stop now; it's time to build real muscle memory!"],
    },
    accentsOptional: false,
  },
  {
    id: 'ac-tildes-2',
    world: 5,
    stageMode: 'standard',
    category: 'accents-special',
    title: { es: 'Polvo de Estrellas: í, ó y ú', en: 'Stardust: Accents II' },
    subtitle: {
      es: 'Completa las vocales con tilde: í, ó y ú',
      en: 'The last accented vowels on Spanish keyboards; semicolons on English ones',
    },
    intro: {
      es: 'Completas las vocales con tilde: í, ó y ú. El movimiento es el mismo de antes, tilde y luego vocal, y ahora lo repites hasta que salga sin pensarlo.',
      en: 'You complete the accented vowels: í, ó and ú. The move is the same as before, accent and then vowel, and now you repeat it until you no longer have to think.',
    },
    introEnUs: {
      es: 'En el teclado inglés practicas el punto y coma junto con el apóstrofo. Los dos son del meñique derecho y están uno al lado del otro.',
      en: 'On an English keyboard you practice the semicolon together with the apostrophe. Both belong to your right pinky and sit side by side.',
    },
    targetKeys: ['í', 'ó', 'ú', 'á', 'é'],
    newKeys: ['í', 'ó', 'ú'],
    layoutNewKeys: { es: ['í', 'ó', 'ú'], en: [';'] },
    textByLayout: true,
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 300,
    exercises: {
      es: ['canción rápido brújula árbol música éxito corazón día búho', 'La práctica metódica dará agilidad única a tu escritura.'],
      en: ["The owl's eyes shine; it's watching the moon's glow.", "It's late; the stars are out; we're still typing."],
    },
    accentsOptional: false,
  },
  {
    id: 'ac-hyphen',
    world: 5,
    stageMode: 'standard',
    category: 'accents-special',
    title: { es: 'Senderos de Hielo: el guion', en: 'Ice Trails: the Hyphen' },
    subtitle: {
      es: 'El meñique derecho alcanza el guion para unir y separar ideas',
      en: 'Your right pinky reaches the hyphen to join and split ideas',
    },
    intro: {
      es: 'El guion une palabras compuestas y también separa ideas dentro de una frase. Lo pulsa el meñique derecho. Entre dos palabras unidas va sin espacios; como pausa, lleva un espacio a cada lado.',
      en: 'The hyphen joins compound words and also splits ideas inside a sentence. Your right pinky presses it. Between joined words it has no spaces; as a pause, it gets one on each side.',
    },
    targetKeys: ['-', ...VOWELS],
    newKeys: ['-'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 305,
    exercises: {
      es: ['ida-vuelta norte-sur blanco-azul franco-suizo físico-químico', 'La tundra es fría - muy fría - pero el búho no tiene miedo.'],
      en: ['well-known ice-cold self-made north-west long-term', "It's cold - very cold - but the owl isn't afraid at all."],
    },
    accentsOptional: true,
  },
  {
    id: 'ac-2-quotes',
    world: 5,
    stageMode: 'standard',
    category: 'accents-special',
    title: { es: 'Ecos de la Noche: comillas', en: 'Night Echoes: Quotes' },
    subtitle: {
      es: 'Cita entre comillas lo que dice el búho',
      en: 'Put what the owl says in quotes',
    },
    intro: {
      es: 'Las comillas encierran lo que alguien dice, y se escriben con Shift. Siempre van en pareja: una al abrir y otra al cerrar, pegadas al texto de adentro.',
      en: 'Quotes wrap what someone says, and they are typed with Shift. They always come in pairs: one to open and one to close, right against the text inside.',
    },
    targetKeys: ['"', "'", ':', '.'],
    newKeys: ['"'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 310,
    exercises: {
      es: ['El búho dijo: "Mira la luna." Es un ave nocturna y sabia.', 'La lechuza gritó: "¡Silencio!" y la tundra quedó en calma.'],
      en: ['The owl said: "Look at the moon." It is a wise night bird.', 'The barn owl cried: "Quiet!" and the tundra went still.'],
    },
    accentsOptional: true,
  },
  {
    id: 'ac-3-aurora',
    world: 5,
    stageMode: 'time-trial',
    category: 'accents-special',
    title: { es: 'Aurora Veloz', en: 'Aurora Dash' },
    subtitle: {
      es: '¡Escribe bajo la aurora antes de que amanezca!',
      en: 'Type under the aurora before the sun comes up!',
    },
    intro: {
      es: 'Un repaso contrarreloj de los signos de este mundo y del anterior. No te detengas a corregir cada detalle: mantén un ritmo que puedas sostener hasta el final.',
      en: "A timed review of the marks from this world and the last one. Don't stop over every detail: keep a pace you can hold until the end.",
    },
    targetKeys: ['á', 'é', 'í', 'ó', 'ú', ':', ';', '!'],
    newKeys: [],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 330,
    exercises: {
      es: ['La aurora pinta el cielo: verde, azul y violeta. ¡Qué noche mágica!', 'El búho vigila la tundra; sus ojos brillan más que la luna.'],
      en: ['The aurora paints the sky: green, blue and violet. What a magic night!', 'The owl watches the tundra; its eyes shine brighter than the moon.'],
    },
    accentsOptional: true,
  },
  {
    id: 'ac-4-mountain',
    world: 5,
    stageMode: 'boss',
    category: 'accents-special',
    title: { es: 'Monte del Búho', en: 'Owl Mountain' },
    subtitle: {
      es: '¡Supera el Monte para desbloquear la Sabana y a la Cebra!',
      en: 'Beat the Mountain to unlock the Savanna and the Zebra!',
    },
    intro: {
      es: 'El jefe de la Tundra pone todo en un mismo texto: comillas, preguntas, mayúsculas y punto y coma. Pide mucha precisión, así que vale más ir constante que correr. Ojo con el reloj.',
      en: 'The Tundra boss puts it all in one text: quotes, questions, capitals and semicolons. It demands high accuracy, so a steady pace beats a rush. Keep an eye on the clock.',
    },
    targetKeys: ['á', 'é', 'í', 'ó', 'ú', '"', '-', '?'],
    newKeys: [],
    targetWpm: 33,
    minAccuracy: 93,
    timeLimitSec: 65,
    xpReward: 360,
    exercises: {
      es: [
        'En la cima del monte, el búho guardián pregunta: "¿Quién escribe así de rápido?"',
        'Responde con calma, precisión y ritmo; la montaña te dejará pasar.',
      ],
      en: [
        'At the top of the mountain, the guardian owl asks: "Who types this fast?"',
        'Answer with calm, accuracy and rhythm; the mountain will let you pass.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 6: SAVANNA (Zebra) ====================
  {
    id: 'num-1-row',
    world: 6,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Rayas Numéricas: 4, 5, 6 y 7', en: 'Number Stripes: 4, 5, 6 & 7' },
    subtitle: {
      es: 'Los índices suben dos filas: 4 y 5 a la izquierda, 6 y 7 a la derecha',
      en: 'Index fingers reach two rows up: 4 and 5 on the left, 6 and 7 on the right',
    },
    intro: {
      es: 'Subes a la fila de los números. Los índices cubren cuatro: 4 y 5 el izquierdo, 6 y 7 el derecho. Es un salto de dos filas, así que vuelve a F y J después de cada número.',
      en: "You go up to the number row. Your index fingers cover four numbers: 4 and 5 with the left, 6 and 7 with the right. It's a two-row jump, so return to F and J after each one.",
    },
    targetKeys: ['4', '5', '6', '7'],
    newKeys: ['4', '5', '6', '7'],
    targetWpm: 29,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 300,
    exercises: {
      es: ['44 55 66 77 45 67 54 76 456 567 4567 7654 457 664', 'Hay 4 cebras, 5 jirafas, 6 ñus y 7 leones en la sabana.'],
      en: ['44 55 66 77 45 67 54 76 456 567 4567 7654 457 664', 'There are 4 zebras, 5 giraffes, 6 gnus and 7 lions here.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-38',
    world: 6,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Charca de Agua: 3, 8, 2 y 9', en: 'Watering Hole: 3, 8, 2 & 9' },
    subtitle: {
      es: 'Los dedos medios suben a 3 y 8; los anulares, a 2 y 9',
      en: 'Middle fingers reach 3 and 8; ring fingers reach 2 and 9',
    },
    intro: {
      es: 'Los dedos medios toman el 3 y el 8, y los anulares, el 2 y el 9. Cada dedo sube casi en línea recta desde su lugar en la fila guía.',
      en: 'Your middle fingers take 3 and 8, and your ring fingers take 2 and 9. Each finger goes up almost in a straight line from its place on the home row.',
    },
    targetKeys: ['2', '3', '8', '9', '4', '5', '6', '7'],
    newKeys: ['3', '8', '2', '9'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 310,
    exercises: {
      es: ['33 88 22 99 38 29 83 92 238 389 2389 9832 348 297', 'La manada bebe a las 8 y a las 3; hay 29 ñus y 32 cebras.'],
      en: ['33 88 22 99 38 29 83 92 238 389 2389 9832 348 297', 'The herd drinks at 8 and at 3; there are 29 gnus and 32 zebras.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-10',
    world: 6,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Huellas en el Lodo: 1 y 0', en: 'Mud Tracks: 1 & 0' },
    subtitle: {
      es: 'Los meñiques cierran la fila: 1 a la izquierda y 0 a la derecha',
      en: 'Your pinkies finish the row: 1 on the left and 0 on the right',
    },
    intro: {
      es: 'Los meñiques cierran la fila con el 1 y el 0. Con ellos ya tienes los diez números, y vas a escribir cantidades y años completos.',
      en: "Your pinkies finish the row with 1 and 0. That gives you all ten numbers, and you'll type full amounts and years.",
    },
    targetKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    newKeys: ['1', '0'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 320,
    exercises: {
      es: ['11 00 10 01 100 101 1000 2026 19 28 37 46 50', 'En 30 días de práctica superarás 65 palabras por minuto.'],
      en: ['11 00 10 01 100 101 1000 2026 19 28 37 46 50', 'Within 30 days of focus you can pass 65 words per minute.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-3-herd',
    world: 6,
    stageMode: 'time-trial',
    category: 'numbers',
    title: { es: 'Estampida Contada', en: 'Herd Count Dash' },
    subtitle: {
      es: '¡Cuenta la manada antes de que cruce el río!',
      en: 'Count the herd before it crosses the river!',
    },
    intro: {
      es: 'Contrarreloj con números dentro de las frases. Lo difícil es pasar de las letras a los números y volver sin perder la posición: usa las marcas de F y J para ubicarte.',
      en: 'A timed stage with numbers inside sentences. The hard part is going from letters to numbers and back without losing your place: use the ridges on F and J to find it.',
    },
    targetKeys: ['1', '2', '3', '4', '5', '7', '9', '0'],
    newKeys: [],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 330,
    exercises: {
      es: ['Cuento 12 cebras, 30 ñus, 7 jirafas y 4 leones junto al río.', 'En 2026 la manada recorrió 1500 km en 90 días de viaje.'],
      en: ['I count 12 zebras, 30 gnus, 7 giraffes and 4 lions by the river.', 'In 2026 the herd walked 1500 km in 90 days of travel.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-2-market',
    world: 6,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Mercado de la Sabana: $ % /', en: 'Savanna Market: $ % /' },
    subtitle: {
      es: 'Precios, descuentos y fechas con Shift sobre los números',
      en: 'Prices, discounts and dates with Shift over the numbers',
    },
    intro: {
      es: 'Precios, descuentos y fechas con los símbolos $, % y /. Abajo ves qué dedo usa cada uno y si lleva Shift en tu teclado. Van pegados al número, sin espacio.',
      en: 'Prices, discounts and dates with the symbols $, % and /. Below you can see which finger types each one and whether it needs Shift on your keyboard. They go right against the number.',
    },
    targetKeys: ['$', '%', '/', '1', '2', '3', '5', '7'],
    newKeys: ['$', '%', '/'],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 360,
    exercises: {
      es: ['La fruta cuesta $3 y el agua $2. Hoy hay 25% de descuento.', 'El safari sale el 12/05 a las 7 y vuelve el 15/05 a las 18.'],
      en: ['Fruit costs $3 and water costs $2. Today there is 25% off.', 'The safari leaves on 05/12 at 7 and comes back on 05/15 at 6.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-4-baobab',
    world: 6,
    stageMode: 'boss',
    category: 'numbers',
    title: { es: 'Gran Baobab', en: 'Great Baobab' },
    subtitle: {
      es: '¡Supera el Baobab para desbloquear el Pantano y al Cocodrilo!',
      en: 'Beat the Baobab to unlock the Swamp and the Crocodile!',
    },
    intro: {
      es: 'El jefe de la Sabana mezcla cantidades, medidas y porcentajes en frases largas. Lee el número completo antes de escribirlo, y así no te detienes en cada cifra. Termina antes de 00:00.',
      en: "The Savanna boss mixes amounts, measures and percentages in long sentences. Read the whole number before typing it, so you don't stop at every digit. Finish before 00:00.",
    },
    targetKeys: ['1', '2', '3', '4', '5', '8', '0', '%'],
    newKeys: [],
    targetWpm: 34,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 400,
    exercises: {
      es: ['El Gran Baobab tiene 800 años, mide 25 m y da sombra a 40 cebras.', 'Si escribes 35 palabras por minuto con 95% de precisión, ¡ganas!'],
      en: ['The Great Baobab is 800 years old, 25 m tall and shades 40 zebras.', 'Type 35 words per minute with 95% accuracy and you win!'],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 7: SWAMP (Crocodile) ====================
  {
    id: 'sw-1-pairs',
    world: 7,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Charcos de Sílabas', en: 'Letter Pair Puddles' },
    subtitle: {
      es: 'Las sílabas y palabras más comunes, hasta que salgan solas',
      en: 'The most common letter pairs and words, until they flow on their own',
    },
    intro: {
      es: 'Desde aquí no hay letras nuevas: ahora entrenas la fluidez. Practicas las palabras y grupos de letras más comunes, para que los dedos los escriban de un solo impulso.',
      en: 'From here on there are no new letters: now you train fluency. You practice the most common words and letter pairs, so your fingers type them in a single motion.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 34,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 380,
    exercises: {
      es: ['que de la en el los se del las por con una para como', 'ca co cu que qui gue gui cha che chi lla lle llo rra rre'],
      en: ['the and that have with this from they will would there their', 'th he in er an re on at en nd st es ed or ti is'],
    },
  },
  {
    id: 'sw-trios',
    world: 7,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Raíces Enredadas: grupos de tres', en: 'Tangled Roots: Letter Trios' },
    subtitle: {
      es: 'Grupos de tres letras que aparecen en todas partes',
      en: 'Three-letter groups that show up everywhere',
    },
    intro: {
      es: 'Los mismos grupos de tres letras aparecen en muchísimas palabras. Si los escribes como una sola unidad, y no letra por letra, todas esas palabras salen más rápido.',
      en: 'The same groups of three letters appear in a huge number of words. When you type them as one unit instead of letter by letter, all those words come out faster.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 34,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 385,
    exercises: {
      es: ['tra tre tri pla ble cla gra pro bra fre str ción ente', 'la tribu trabaja, el grillo brinca y la planta crece entre piedras'],
      en: ['the ing and ion ent str thr pre pro con ter all', 'three strong trees stand in the string of green islands'],
    },
    accentsOptional: true,
  },
  {
    id: 'sw-2-double',
    world: 7,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Huellas Dobles', en: 'Double Tracks' },
    subtitle: {
      es: 'Letras dobles sin trabarte: ll, rr, cc, ee, oo',
      en: 'Double letters without stumbling: ll, ss, ff, ee, oo',
    },
    intro: {
      es: 'Las letras dobles se pulsan dos veces con el mismo dedo. El truco es dar dos toques cortos y parejos, sin dejar la tecla hundida ni acelerar el segundo.',
      en: 'Double letters are two presses with the same finger. The trick is two short, even taps, without holding the key down or rushing the second one.',
    },
    targetKeys: ['l', 'r', 'c', 'e', 'o', 's', 'f', 'p', 'm'],
    newKeys: [],
    targetWpm: 35,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 390,
    exercises: {
      es: ['llama lluvia perro carro acción leer cooperar innato llorar', 'el cocodrilo corre rápido por la orilla del arroyo cercano'],
      en: ['little letter coffee swimming happy summer bubble green moon', 'the crocodile will stroll across the muddy, foggy marsh'],
    },
    accentsOptional: true,
  },
  {
    id: 'sw-3-lilies',
    world: 7,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Salto de Nenúfares', en: 'Lily Pad Hop' },
    subtitle: {
      es: '¡Salta de nenúfar en nenúfar antes de que el cocodrilo te alcance!',
      en: 'Hop from lily pad to lily pad before the crocodile catches up!',
    },
    intro: {
      es: 'Contrarreloj con palabras cortas y muy comunes. Como ya las conoces, intenta no pensar en las letras: mira la palabra completa y déjala salir.',
      en: 'A timed stage with short, very common words. You already know them, so try not to think about letters: look at the whole word and let it flow.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 36,
    minAccuracy: 93,
    timeLimitSec: 50,
    xpReward: 410,
    exercises: {
      es: ['hay que ver lo que es de todo y para todos los que son como ella', 'el agua del pantano es verde y el cocodrilo nada muy despacio'],
      en: ['all of the people who are in this place can see what we do', 'the swamp water is green and the crocodile swims very slowly'],
    },
  },
  {
    id: 'sw-phrases',
    world: 7,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Orilla Tranquila: frases cortas', en: 'Quiet Bank: Short Sentences' },
    subtitle: {
      es: 'Frases cortas completas, con mayúscula y punto',
      en: 'Short full sentences, with a capital and a period',
    },
    intro: {
      es: 'Frases muy cortas, cada una con mayúscula al inicio y punto al final. Practicas ese cierre y arranque: punto, espacio, Shift y seguir sin pausa.',
      en: 'Very short sentences, each with a capital at the start and a period at the end. You practice that finish and restart: period, space, Shift, and on without a pause.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 36,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 420,
    exercises: {
      es: ['El sol sale. El agua brilla. Una garza pesca. El viento sopla.', 'Nada con calma. Respira. Escribe sin mirar. Así se avanza.'],
      en: ['The sun rises. The water shines. A heron fishes. The wind blows.', 'Swim with calm. Breathe. Type without looking. That is how you grow.'],
    },
    accentsOptional: true,
  },
  {
    id: 'sw-4-mangrove',
    world: 7,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Manglar del Cocodrilo', en: 'Crocodile Mangrove' },
    subtitle: {
      es: '¡Supera el Manglar para desbloquear el Bosque y al Oso!',
      en: 'Beat the Mangrove to unlock the Forest and the Bear!',
    },
    intro: {
      es: 'El jefe del Pantano te da frases largas con signos en medio. Si fallas una letra, no te frenes: recupera el ritmo en la palabra siguiente y llega al final antes de 00:00.',
      en: "The Swamp boss gives you long sentences with marks in the middle. If you miss a letter, don't freeze: get your rhythm back on the next word and reach the end before 00:00.",
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 37,
    minAccuracy: 93,
    timeLimitSec: 65,
    xpReward: 440,
    exercises: {
      es: [
        'El cocodrilo espera bajo el manglar: si dudas, te alcanza; si fluyes, lo dejas atrás.',
        'Mantén las manos relajadas y escribe cada palabra completa sin mirar.',
      ],
      en: [
        'The crocodile waits under the mangrove: hesitate and it catches you; flow and you leave it behind.',
        'Keep your hands relaxed and type each word in full without looking.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 8: FOREST (Bear) ====================
  {
    id: 'fl-1-speed',
    world: 8,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Sendero del Oso: lee por delante', en: 'Bear Trail: Read Ahead' },
    subtitle: {
      es: '¡Corre por el sendero leyendo siempre una palabra por delante!',
      en: 'Run down the trail, always scanning one word ahead!',
    },
    intro: {
      es: 'Aprendes a leer por delante: mientras los dedos escriben una palabra, los ojos ya van en la siguiente. Así desaparecen las pausas entre palabras. Es contrarreloj.',
      en: "You learn to read ahead: while your fingers type one word, your eyes are already on the next. That's what removes the pauses between words. This stage is timed.",
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 38,
    minAccuracy: 93,
    timeLimitSec: 45,
    xpReward: 460,
    exercises: {
      es: ['Cuando tus ojos leen la siguiente palabra antes de terminar la actual, tus dedos fluyen sin pausas bruscas.'],
      en: ['When your eyes scan one word ahead of your fingers, hesitation vanishes and every sentence flows like music.'],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-2-honey',
    world: 8,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'El Panal: ritmo parejo', en: 'The Beehive: Even Rhythm' },
    subtitle: {
      es: 'Escribe con un ritmo constante, sin acelerones ni frenazos',
      en: 'Type at a steady beat, with no sudden bursts or stops',
    },
    intro: {
      es: 'Lo importante aquí es el ritmo. Imagina un metrónomo y da cada tecla con el mismo tiempo, también en las palabras fáciles. Un ritmo parejo evita errores y cansa menos.',
      en: 'Rhythm is what matters here. Imagine a metronome and give every key the same time, even in easy words. An even rhythm prevents mistakes and is less tiring.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 38,
    minAccuracy: 94,
    timeLimitSec: 60,
    xpReward: 470,
    exercises: {
      es: [
        'El oso encontró un panal lleno de miel dorada en el viejo roble del bosque.',
        'Escribe con ritmo parejo, como las abejas que trabajan sin parar todo el día.',
      ],
      en: [
        'The bear found a beehive full of golden honey in the old forest oak.',
        'Type with an even rhythm, like the bees that work all day without stopping.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-leaves',
    world: 8,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Hojas al Viento: puntuación', en: 'Leaves in the Wind: Punctuation' },
    subtitle: {
      es: 'Comas, puntos y signos sin perder el ritmo',
      en: 'Commas, periods and marks without losing the beat',
    },
    intro: {
      es: 'Un texto lleno de comas, puntos, preguntas y exclamaciones. La meta es que los signos no te corten el ritmo: trátalos como una letra más de la palabra.',
      en: 'A text full of commas, periods, questions and exclamations. The goal is to keep marks from breaking your rhythm: treat them as one more letter of the word.',
    },
    targetKeys: [',', '.', '?', '!', ';', ':'],
    newKeys: [],
    targetWpm: 39,
    minAccuracy: 94,
    timeLimitSec: 60,
    xpReward: 480,
    exercises: {
      es: [
        '¿Oyes eso? Es el viento: mueve hojas, ramas y nidos. ¡Qué bosque tan vivo!',
        'El oso camina despacio; huele la miel, mira el río y sigue su camino.',
      ],
      en: [
        'Do you hear that? It is the wind: it moves leaves, branches and nests. What a lively forest!',
        'The bear walks slowly; it smells honey, looks at the river and keeps going.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-3-mushrooms',
    world: 8,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Hongos Veloces', en: 'Mushroom Dash' },
    subtitle: {
      es: '¡Llega al río antes de que el oso se coma todos los peces!',
      en: 'Reach the river before the bear eats all the fish!',
    },
    intro: {
      es: 'Una carrera corta: una sola frase y muy poco tiempo. Aplica lo que practicaste antes, leer por delante y mantener el ritmo, pero a tu máxima velocidad.',
      en: 'A short sprint: one sentence and very little time. Use what you just practiced, reading ahead and keeping the beat, but at your top speed.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 40,
    minAccuracy: 94,
    timeLimitSec: 35,
    xpReward: 490,
    exercises: {
      es: ['Entre hongos rojos y pinos altos, el oso corre feliz hacia el río para pescar su cena.'],
      en: ['Between red mushrooms and tall pines, the happy bear runs to the river to catch its dinner.'],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-numbers',
    world: 8,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Anillos del Árbol: texto con números', en: 'Tree Rings: Text with Numbers' },
    subtitle: {
      es: 'Mezcla palabras y números sin mirar el teclado',
      en: 'Mix words and numbers without looking at the keyboard',
    },
    intro: {
      es: 'Palabras, números y medidas en el mismo texto. Los números obligan a dejar la fila guía, así que lo que entrenas es volver a ella sin mirar.',
      en: 'Words, numbers and measures in the same text. Numbers force you off the home row, so what you train here is getting back to it without looking.',
    },
    targetKeys: [...COMMON, '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    newKeys: [],
    targetWpm: 40,
    minAccuracy: 94,
    timeLimitSec: 60,
    xpReward: 505,
    exercises: {
      es: [
        'Este roble tiene 250 anillos: creció 3 cm cada año durante 2 siglos.',
        'El oso pesa 180 kg, come 15 kg de comida al día y duerme 5 meses.',
      ],
      en: [
        'This oak has 250 rings: it grew 3 cm each year for 2 centuries.',
        'The bear weighs 180 kg, eats 15 kg of food a day and sleeps 5 months.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-4-oak',
    world: 8,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Gran Roble del Bosque', en: 'Great Forest Oak' },
    subtitle: {
      es: '¡Supera el Gran Roble para desbloquear el Río y al Hipopótamo!',
      en: 'Beat the Great Oak to unlock the River and the Hippo!',
    },
    intro: {
      es: 'El jefe del Bosque es una sola frase con el tiempo muy justo. No hay margen para muchas correcciones: arranca tranquilo, lee por delante y no aflojes al final.',
      en: "The Forest boss is a single sentence with very tight time. There's no room for many corrections: start calm, read ahead and don't ease off at the end.",
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 41,
    minAccuracy: 94,
    timeLimitSec: 35,
    xpReward: 520,
    exercises: {
      es: ['Bajo el Gran Roble, el oso guardián te reta: escribe rápido sin perder la calma ni la precisión.'],
      en: ['Under the Great Oak, the guardian bear dares you: type fast without losing your calm or your accuracy.'],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 9: RIVER & POND (Hippo) ====================
  {
    id: 'rv-1-pond',
    world: 9,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Estanque Sereno: textos largos', en: 'Calm Pond: Long Texts' },
    subtitle: {
      es: 'Mantén la precisión de principio a fin en un texto largo',
      en: 'Keep your accuracy from start to finish in a long text',
    },
    intro: {
      es: 'Un texto más largo que los anteriores, para entrenar la resistencia. Lo difícil no es la velocidad, sino mantener la misma precisión en la última frase que en la primera.',
      en: "A longer text than before, to build endurance. The hard part isn't speed, but keeping the same accuracy in the last sentence as in the first.",
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 40,
    minAccuracy: 94,
    timeLimitSec: 90,
    xpReward: 540,
    exercises: {
      es: [
        'El hipopótamo pasa el día en el agua fresca del estanque.',
        'Parece lento, pero cuando quiere puede correr muy rápido.',
        'Así también es tu escritura: calma por fuera, velocidad por dentro.',
      ],
      en: [
        'The hippo spends the day in the cool water of the pond.',
        'It looks slow, but when it wants to it can run very fast.',
        'Your typing is the same: calm on the outside, speed on the inside.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'rv-stones',
    world: 9,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Piedras del Río: texto mixto', en: 'River Stones: Mixed Text' },
    subtitle: {
      es: 'Mayúsculas, números y signos en un mismo párrafo',
      en: 'Capitals, numbers and marks in a single paragraph',
    },
    intro: {
      es: 'Un párrafo con todo mezclado: mayúsculas, números, preguntas y exclamaciones, como los textos que escribes de verdad. Lee por delante para que nada te tome por sorpresa.',
      en: 'A paragraph with everything mixed in: capitals, numbers, questions and exclamations, like the texts you type in real life. Read ahead so nothing catches you off guard.',
    },
    targetKeys: [...COMMON, '1', '2', '3', '5', '?', '!'],
    newKeys: [],
    targetWpm: 41,
    minAccuracy: 94,
    timeLimitSec: 60,
    xpReward: 550,
    exercises: {
      es: [
        'El 3 de mayo, Ana y Leo vieron 12 hipopótamos en el río Nilo.',
        '¿Sabías que un hipopótamo pesa 1500 kg? ¡Y aun así nada muy bien!',
      ],
      en: [
        'On May 3, Ana and Leo saw 12 hippos in the Nile River.',
        'Did you know a hippo weighs 1500 kg? And it still swims very well!',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'rv-2-rapids',
    world: 9,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Rápidos del Río', en: 'River Rapids' },
    subtitle: {
      es: '¡Sigue la corriente sin detenerte hasta la cascada!',
      en: 'Follow the current without stopping, all the way to the waterfall!',
    },
    intro: {
      es: 'Contrarreloj con una frase larga y casi sin pausas. Busca un ritmo continuo, como la corriente: si te trabas, sigue adelante sin quedarte en el error.',
      en: 'A timed stage with one long sentence and almost no pauses. Look for a continuous rhythm, like the current: if you stumble, move on instead of dwelling on it.',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 42,
    minAccuracy: 94,
    timeLimitSec: 40,
    xpReward: 560,
    exercises: {
      es: ['El río baja con fuerza entre las rocas; tus dedos siguen la corriente sin detenerse, palabra tras palabra.'],
      en: ['The river rushes between the rocks; your fingers follow the current without stopping, word after word.'],
    },
    accentsOptional: true,
  },
  {
    id: 'rv-otters',
    world: 9,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Nutrias Juguetonas: comillas y guiones', en: 'Playful Otters: Quotes & Dashes' },
    subtitle: {
      es: 'Tildes, comillas y guiones dentro de un texto largo',
      en: 'Quotes, hyphens and apostrophes inside a long text',
    },
    intro: {
      es: 'Un texto largo con comillas y guiones, los signos que más cortan el ritmo. Relaja los meñiques, que aquí son los que más trabajan, y mantén el paso.',
      en: 'A long text with quotes and dashes, the marks that break your rhythm the most. Relax your pinkies, which do most of the work here, and keep the pace.',
    },
    targetKeys: [...COMMON, '"', '-', '!'],
    newKeys: [],
    targetWpm: 43,
    minAccuracy: 94,
    timeLimitSec: 70,
    xpReward: 580,
    exercises: {
      es: [
        'Las nutrias juegan en la orilla - saltan, nadan, ríen - y el hipopótamo dice: "¡Qué energía!"',
        'Después, todas descansan juntas bajo el sol de la tarde.',
      ],
      en: [
        'The otters play on the bank - they jump, swim and laugh - and the hippo says: "What energy!"',
        "Later, they all rest together under the afternoon sun; it's a perfect day.",
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'rv-delta',
    world: 9,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Delta Veloz', en: 'Delta Dash' },
    subtitle: {
      es: '¡Llega al mar antes de que baje la marea!',
      en: 'Reach the sea before the tide goes out!',
    },
    intro: {
      es: 'La última carrera antes del jefe final. Pide más velocidad que cualquier nivel anterior, así que confía en tus dedos y no mires el teclado.',
      en: "The last sprint before the final boss. It asks for more speed than any stage before it, so trust your fingers and don't look at the keyboard.",
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 44,
    minAccuracy: 94,
    timeLimitSec: 45,
    xpReward: 610,
    exercises: {
      es: ['El río se abre en mil canales antes de llegar al mar; tus dedos eligen el camino sin dudar.'],
      en: ['The river splits into a thousand channels before the sea; your fingers pick the path without doubt.'],
    },
    accentsOptional: true,
  },
  {
    id: 'fl-2-mastery',
    world: 9,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Gran Cascada: Gran Maestro', en: 'Great Waterfall: Grandmaster' },
    subtitle: {
      es: '¡Jefe final! Supera la Gran Cascada para terminar el juego... y quizá descubrir un secreto',
      en: 'Final boss! Beat the Great Waterfall to finish the game... and maybe find a secret',
    },
    intro: {
      es: 'El jefe final del juego: una frase muy larga con todo lo que aprendiste, desde la fila guía hasta los números. Respira, mantén el ritmo y termina antes de 00:00.',
      en: 'The final boss of the game: one very long sentence with everything you learned, from the home row to the numbers. Breathe, keep the beat and finish before 00:00.',
    },
    targetKeys: [...VOWELS, '1', '2', '3', ',', '.'],
    newKeys: [],
    targetWpm: 45,
    minAccuracy: 94,
    timeLimitSec: 50,
    xpReward: 650,
    exercises: {
      es: [
        'Dominar el teclado en 2026 multiplica tu creatividad: tus ideas viajan de tu mente a la pantalla en segundos, con 10 dedos en armonía total.',
      ],
      en: [
        'Mastering touch typing in 2026 unlocks effortless creation: thoughts travel straight from your mind onto the screen with all 10 fingers in harmony.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 10: SECRET ARCTIC (Tux) ====================
  {
    id: 'tx-1-terminal',
    world: 10,
    stageMode: 'standard',
    category: 'code',
    title: { es: 'Terminal Helada: comandos', en: 'Frozen Terminal: Commands' },
    subtitle: {
      es: 'Tux te enseña sus comandos favoritos de Linux',
      en: 'Tux shows you his favorite Linux commands',
    },
    intro: {
      es: 'Llegaste al mundo secreto. Escribes comandos reales de una terminal de Linux, para moverte entre carpetas y copiar archivos. Aquí cada espacio, guion y barra cuenta.',
      en: 'Welcome to the secret world. You type real Linux terminal commands that move between folders and copy files. Here every space, hyphen and slash counts.',
    },
    targetKeys: ['-', '/', '.', 'l', 's', 'c', 'd'],
    newKeys: ['-', '/'],
    targetWpm: 26,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 500,
    exercises: both('ls -la cd /home/tux mkdir notas cd .. pwd clear', 'cat hola.txt cp foto.png fotos/ mv viejo.txt nuevo.txt'),
  },
  {
    id: 'tx-wildcards',
    world: 10,
    stageMode: 'standard',
    category: 'code',
    title: { es: 'Comodines de Hielo: * y +', en: 'Ice Wildcards: * and +' },
    subtitle: {
      es: 'Usa comodines para muchos archivos a la vez y da permisos con +',
      en: 'Match many files at once with wildcards and grant permissions with +',
    },
    intro: {
      es: 'El asterisco es un comodín: *.txt significa todos los archivos que terminan en .txt. El signo + sirve, entre otras cosas, para dar permisos con chmod.',
      en: 'The asterisk is a wildcard: *.txt means every file ending in .txt. The + sign is used, among other things, to grant permissions with chmod.',
    },
    targetKeys: ['*', '+', '-', '.'],
    newKeys: ['*', '+'],
    targetWpm: 26,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 510,
    exercises: both('ls *.txt rm *.tmp cp *.png fotos/ chmod +x zoo.sh', 'du -sh * chmod +r notas.txt ls -la *.md g++ tux.cpp'),
  },
  {
    id: 'tx-2-code',
    world: 10,
    stageMode: 'standard',
    category: 'code',
    title: { es: 'Código de Tux: ( ) = ;', en: 'Tux Code: ( ) = ;' },
    subtitle: {
      es: 'Paréntesis, igual y punto y coma: escribe tu primer programa',
      en: 'Parentheses, equals and semicolons: write your first program',
    },
    intro: {
      es: 'Tus primeras líneas de código. Los paréntesis agrupan y siempre van en pareja, el igual guarda un valor y el guion bajo une palabras en un nombre. Mira abajo cuáles llevan Shift.',
      en: 'Your first lines of code. Parentheses group things and always come in pairs, the equals sign stores a value and the underscore joins words in a name. Check below which ones need Shift.',
    },
    targetKeys: ['(', ')', '=', ';', '"', '+', '*', '_'],
    newKeys: ['(', ')', '=', '_'],
    targetWpm: 27,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 520,
    exercises: {
      es: ['total = (precio + envio) * 2; print("Hola, Tux!")', 'nivel = nivel + 1; vidas = vidas - 1; es_hacker = True;'],
      en: ['total = (price + shipping) * 2; print("Hello, Tux!")', 'level = level + 1; lives = lives - 1; is_hacker = True;'],
    },
  },
  {
    id: 'tx-strings',
    world: 10,
    stageMode: 'standard',
    category: 'code',
    title: { es: "Mensajes de Tux: ' y %", en: "Tux Messages: ' and %" },
    subtitle: {
      es: 'Texto entre comillas simples y valores con % dentro del mensaje',
      en: 'Text in single quotes and values dropped in with %',
    },
    intro: {
      es: 'En programación, el texto va entre comillas simples. El signo % reserva un lugar en el mensaje que luego se llena con un valor, y entre números da el resto de una división.',
      en: 'In code, text goes between single quotes. The % sign holds a spot in the message that is later filled with a value, and between numbers it gives the remainder of a division.',
    },
    targetKeys: ["'", '%', '=', '(', ')', '.'],
    newKeys: ["'", '%'],
    targetWpm: 27,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 530,
    exercises: {
      es: ["nombre = 'Tux' print('Hola, %s.' % nombre)", "texto = 'nivel %d de %d' % (nivel, total) resto = 10 % 3"],
      en: ["name = 'Tux' print('Hello, %s.' % name)", "text = 'level %d of %d' % (level, total) rest = 10 % 3"],
    },
  },
  {
    id: 'tx-3-kernel',
    world: 10,
    stageMode: 'time-trial',
    category: 'code',
    title: { es: 'Compilando el Núcleo', en: 'Compiling the Kernel' },
    subtitle: {
      es: '¡Instala, guarda y sube tus cambios antes de que se congele el servidor!',
      en: 'Install, commit and push before the server freezes!',
    },
    intro: {
      es: 'Contrarreloj con comandos encadenados. Con && el segundo comando solo corre si el primero salió bien. Son dos toques seguidos de la misma tecla, sin soltar Shift.',
      en: "A timed stage with chained commands. With && the second command only runs if the first one worked. It's two taps in a row on the same key, without letting go of Shift.",
    },
    targetKeys: ['&', '-', '"', '.'],
    newKeys: ['&'],
    targetWpm: 28,
    minAccuracy: 92,
    timeLimitSec: 50,
    xpReward: 540,
    exercises: {
      es: ['sudo apt update && sudo apt install vim git', 'git add . && git commit -m "nivel 10" && git push'],
      en: ['sudo apt update && sudo apt install vim git', 'git add . && git commit -m "level 10" && git push'],
    },
  },
  {
    id: 'tx-4-server',
    world: 10,
    stageMode: 'boss',
    category: 'code',
    title: { es: 'Servidor Ártico de Tux', en: "Tux's Arctic Server" },
    subtitle: {
      es: '¡El reto secreto final! Arranca el servidor de Tux',
      en: 'The final secret challenge! Boot up Tux’s server',
    },
    intro: {
      es: 'El jefe secreto junta código y comandos con todos los símbolos de este mundo. Casi no hay palabras comunes que te ayuden, así que ve símbolo por símbolo, pero sin perder de vista el reloj.',
      en: "The secret boss combines code and commands with every symbol from this world. There are few common words to help you, so go symbol by symbol, but don't lose sight of the clock.",
    },
    targetKeys: ['(', ')', ':', '/', '*', '-', '=', '.'],
    newKeys: [],
    targetWpm: 30,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 700,
    exercises: {
      es: ['def ganar(ppm, precision): return ppm * precision / 100;', 'chmod +x zoo.sh && ./zoo.sh --modo=artico --nivel=final'],
      en: ['def win(wpm, accuracy): return wpm * accuracy / 100;', 'chmod +x zoo.sh && ./zoo.sh --mode=arctic --level=final'],
    },
  },
];

/** Stage codes read "world-number", and the boss is "world-★" */
export const LESSONS: Lesson[] = STAGES.map((stage, i) => {
  const inWorld = STAGES.filter((s) => s.world === stage.world);
  const n = inWorld.indexOf(stage) + 1;
  return {
    ...stage,
    order: i + 1,
    code: `${stage.world}-${stage.stageMode === 'boss' ? '★' : n}`,
  };
});

export function getWorldLessons(world: WorldId): Lesson[] {
  return LESSONS.filter((l) => l.world === world);
}

export function stripAccents(text: string): string {
  const map: Record<string, string> = {
    á: 'a',
    é: 'e',
    í: 'i',
    ó: 'o',
    ú: 'u',
    Á: 'A',
    É: 'E',
    Í: 'I',
    Ó: 'O',
    Ú: 'U',
    ü: 'u',
    Ü: 'U',
  };
  return text.replace(/[áéíóúÁÉÍÓÚüÜ]/g, (m) => map[m] || m);
}

function isSpanishKeyboard(layout: KeyboardLayoutId): boolean {
  return layout === 'es-latam' || layout === 'es-spain';
}

export function getLessonNewKeys(lesson: Lesson, keyboardLayout: KeyboardLayoutId): string[] {
  if (!lesson.layoutNewKeys) return lesson.newKeys;
  return isSpanishKeyboard(keyboardLayout) ? lesson.layoutNewKeys.es : lesson.layoutNewKeys.en;
}

/** The explanation shown before a stage */
export function getLessonIntro(lesson: Lesson, lang: Language, keyboardLayout: KeyboardLayoutId): string {
  const intro = (!isSpanishKeyboard(keyboardLayout) && lesson.introEnUs) || lesson.intro || lesson.subtitle;
  return intro[lang];
}

/** Keys the stage trains besides its new ones: only those its text really uses on this keyboard */
export function getLessonReviewKeys(
  lesson: Lesson,
  courseLang: Language,
  includeAccents: boolean,
  keyboardLayout: KeyboardLayoutId
): string[] {
  const text = getLessonText(lesson, courseLang, includeAccents, keyboardLayout);
  const newKeys = getLessonNewKeys(lesson, keyboardLayout);
  return [...new Set(lesson.targetKeys)].filter((k) => k !== ' ' && !newKeys.includes(k) && text.includes(k));
}

export function getLessonText(
  lesson: Lesson,
  courseLang: Language,
  includeAccents: boolean,
  keyboardLayout: KeyboardLayoutId = 'es-latam'
): string {
  const isSpanishKb = isSpanishKeyboard(keyboardLayout);
  const effectiveLang: Language = lesson.textByLayout ? (isSpanishKb ? 'es' : 'en') : courseLang;

  let raw = lesson.exercises[effectiveLang].join(' ');

  if (!isSpanishKb) {
    raw = stripAccents(raw)
      .replace(/ñ/g, 'n')
      .replace(/Ñ/g, 'N')
      .replace(/[¿¡]/g, '');
  } else if (!includeAccents && lesson.accentsOptional !== false) {
    raw = stripAccents(raw);
  }

  return raw.replace(/\s+/g, ' ').trim();
}
