import { AnimalId, BiomeId, Language, WorldId } from '../types';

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
