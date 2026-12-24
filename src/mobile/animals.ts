import { AnimalId, Language, WorldId } from '../types';
import { FINAL_WORLD, WORLD_IDS, WORLD_INFO } from '../data/worlds';
import { isWorldOpen, MobileProgress } from './progress';
import { MOBILE_STAGES } from './stages';

/** Boss speeds for the two fast companions. Thumbs are slower than ten fingers */
export const CHEETAH_WPM = 40;
export const TREX_WPM = 55;

type Stages = MobileProgress['stages'];

export interface MobileAnimal {
  id: AnimalId;
  name: Record<Language, string>;
  requirement: Record<Language, string>;
  /** Shown as "???" until it is unlocked */
  secret?: boolean;
  unlocked: (stages: Stages) => boolean;
}

const NAMES: Record<AnimalId, Record<Language, string>> = {
  turtle: { es: 'Tortuga', en: 'Turtle' },
  toucan: { es: 'Tucán', en: 'Toucan' },
  kangaroo: { es: 'Canguro', en: 'Kangaroo' },
  lion: { es: 'León', en: 'Lion' },
  owl: { es: 'Búho', en: 'Owl' },
  zebra: { es: 'Cebra', en: 'Zebra' },
  crocodile: { es: 'Cocodrilo', en: 'Crocodile' },
  bear: { es: 'Oso', en: 'Bear' },
  hippo: { es: 'Hipopótamo', en: 'Hippo' },
  penguin: { es: 'Tux', en: 'Tux' },
  cheetah: { es: 'Guepardo', en: 'Cheetah' },
  dino: { es: 'T-Rex', en: 'T-Rex' },
  panda: { es: 'Panda', en: 'Panda' },
};

const bossAt = (wpm: number) => (stages: Stages) =>
  MOBILE_STAGES.some((s) => s.mode === 'boss' && (stages[s.id]?.bestWpm ?? 0) >= wpm);

const fast = (id: AnimalId, wpm: number): MobileAnimal => ({
  id,
  name: NAMES[id],
  requirement: { es: `Vence a un jefe a ${wpm} PPM o más`, en: `Beat a boss at ${wpm} WPM or faster` },
  unlocked: bossAt(wpm),
});

export const MOBILE_ANIMALS: MobileAnimal[] = [
  ...WORLD_IDS.map((world): MobileAnimal => {
    const { animal, secret } = WORLD_INFO[world];
    return {
      id: animal,
      name: NAMES[animal],
      requirement: secret
        ? { es: 'Termina el juego', en: 'Finish the game' }
        : { es: `Vence al jefe del mundo ${world - 1}`, en: `Beat the boss of world ${world - 1}` },
      secret,
      unlocked: (stages) => isWorldOpen(world as WorldId, stages),
    };
  }),
  fast('cheetah', CHEETAH_WPM),
  fast('dino', TREX_WPM),
  {
    id: 'panda',
    name: NAMES.panda,
    requirement: {
      es: `Saca 3 estrellas en todos los niveles, del mundo 1 al ${FINAL_WORLD}`,
      en: `Get 3 stars on every stage of worlds 1 to ${FINAL_WORLD}`,
    },
    unlocked: (stages) => MOBILE_STAGES.every((s) => s.world > FINAL_WORLD || stages[s.id]?.stars === 3),
  },
];

/** Companions that open between two moments of the same game */
export const newAnimals = (before: Stages, after: Stages) =>
  MOBILE_ANIMALS.filter((a) => a.unlocked(after) && !a.unlocked(before));

/** The chosen companion, or the turtle if a saved choice is not open */
export function activeAnimal({ animal, stages }: MobileProgress): AnimalId {
  return MOBILE_ANIMALS.find((a) => a.id === animal)?.unlocked(stages) ? animal : 'turtle';
}
