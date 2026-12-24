import { Language, WorldId } from '../types';
import { MobileStage } from './worlds/build';
import { WORLD_1 } from './worlds/world1';
import { WORLD_2 } from './worlds/world2';
import { WORLD_3 } from './worlds/world3';
import { WORLD_4 } from './worlds/world4';
import { WORLD_5 } from './worlds/world5';
import { WORLD_6 } from './worlds/world6';
import { WORLD_7 } from './worlds/world7';
import { WORLD_8 } from './worlds/world8';
import { WORLD_9 } from './worlds/world9';
import { WORLD_10 } from './worlds/world10';

export type { MobileStage } from './worlds/build';

/** Every stage in the order they open */
export const MOBILE_STAGES: MobileStage[] = [
  ...WORLD_1,
  ...WORLD_2,
  ...WORLD_3,
  ...WORLD_4,
  ...WORLD_5,
  ...WORLD_6,
  ...WORLD_7,
  ...WORLD_8,
  ...WORLD_9,
  ...WORLD_10,
];

export const worldStages = (world: WorldId) => MOBILE_STAGES.filter((s) => s.world === world);

export const stageText = (stage: MobileStage, lang: Language) => stage.lines[lang].join(' ');
