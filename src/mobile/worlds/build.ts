import { Language, StageMode, WorldId } from '../../types';
import { Thumb } from '../keys';

export interface MobileStage {
  id: string;
  world: WorldId;
  code: string;
  mode: StageMode;
  title: Record<Language, string>;
  intro: Record<Language, string>;
  /** Thumb the stage trains alone */
  only?: Thumb;
  /** Every word switches thumbs on each letter */
  alternates?: boolean;
  targetWpm: number;
  minAccuracy: number;
  /** Seconds to finish, in time trials and bosses */
  timeLimitSec?: number;
  /** Typed one after another, with a space between lines */
  lines: Record<Language, string[]>;
}

interface StageDraft {
  key: string;
  title: Record<Language, string>;
  intro: Record<Language, string>;
  only?: Thumb;
  alternates?: boolean;
  /** Against the clock. The boss always is */
  timed?: boolean;
  wpm: number;
  accuracy: number;
  es: string[];
  en: string[];
}

/** Share of the target speed that still beats the clock */
const SLOWEST = 0.65;

function timeLimit(draft: StageDraft): number {
  const longest = Math.max(draft.es.join(' ').length, draft.en.join(' ').length);
  return Math.ceil((longest / 5 / (draft.wpm * SLOWEST)) * 12) * 5;
}

/** The last stage of a world is its boss */
export function buildWorld(world: WorldId, drafts: StageDraft[]): MobileStage[] {
  return drafts.map((draft, i) => {
    const boss = i === drafts.length - 1;
    return {
      id: `m${world}-${draft.key}`,
      world,
      code: `${world}-${boss ? '★' : i + 1}`,
      mode: boss ? 'boss' : draft.timed ? 'time-trial' : 'standard',
      title: draft.title,
      intro: draft.intro,
      only: draft.only,
      alternates: draft.alternates,
      targetWpm: draft.wpm,
      minAccuracy: draft.accuracy,
      timeLimitSec: boss || draft.timed ? timeLimit(draft) : undefined,
      lines: { es: draft.es, en: draft.en },
    };
  });
}
