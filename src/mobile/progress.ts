import { AnimalId, Language, SoundProfile, ThemeId, WorldId } from '../types';
import { MOBILE_STAGES, MobileStage } from './stages';
import { MobileScore } from './typing';

/** Thumb typing is not comparable with ten fingers, so it has its own progress */
export const MOBILE_STORAGE_KEY = 'typingzoo_mobile_v1';

export interface MobileRecord {
  stars: number;
  bestWpm: number;
  bestAccuracy: number;
}

/** The part of the profile that follows the player's account */
export interface MobileProgress {
  /** Cleared stages only */
  stages: Record<string, MobileRecord>;
  /** Companion on the map and in the stages */
  animal: AnimalId;
}

export interface MobileProfile extends MobileProgress {
  lang: Language;
  theme: ThemeId;
  sound: SoundProfile;
}

export interface MobileResult extends MobileScore {
  passed: boolean;
  failedReason?: 'timeout' | 'accuracy';
  stars: number;
}

export function gradeMobile(stage: MobileStage, score: MobileScore, timedOut = false): MobileResult {
  if (timedOut) return { ...score, passed: false, failedReason: 'timeout', stars: 0 };
  if (score.accuracy < stage.minAccuracy) return { ...score, passed: false, failedReason: 'accuracy', stars: 0 };
  const stars =
    score.wpm >= Math.round(stage.targetWpm * 1.3) && score.accuracy >= 95
      ? 3
      : score.wpm >= stage.targetWpm && score.accuracy >= stage.minAccuracy + 2
      ? 2
      : 1;
  return { ...score, passed: true, stars };
}

/** Keeps the best of every value, so replaying a stage never loses anything */
export function recordResult(profile: MobileProfile, stageId: string, result: MobileResult): MobileProfile {
  if (!result.passed) return profile;
  const record = { stars: result.stars, bestWpm: result.wpm, bestAccuracy: result.accuracy };
  return { ...profile, stages: mergeStages(profile.stages, { [stageId]: record }) };
}

export function mergeStages(a: MobileProgress['stages'], b: MobileProgress['stages']): MobileProgress['stages'] {
  const merged = { ...a };
  for (const [id, record] of Object.entries(b)) {
    const old = merged[id];
    merged[id] = old
      ? {
          stars: Math.max(old.stars, record.stars),
          bestWpm: Math.max(old.bestWpm, record.bestWpm),
          bestAccuracy: Math.max(old.bestAccuracy, record.bestAccuracy),
        }
      : record;
  }
  return merged;
}

export function isStageOpen(index: number, stages: MobileProfile['stages']): boolean {
  return index === 0 || Boolean(stages[MOBILE_STAGES[index]?.id] || stages[MOBILE_STAGES[index - 1]?.id]);
}

/** The first open stage that is not cleared, or the last one when all are */
export function currentStageIndex(stages: MobileProfile['stages']): number {
  const next = MOBILE_STAGES.findIndex((s) => !stages[s.id]);
  return next === -1 ? MOBILE_STAGES.length - 1 : next;
}

/** A world opens with its first stage, once the boss before it is beaten */
export function isWorldOpen(world: WorldId, stages: MobileProfile['stages']): boolean {
  return isStageOpen(MOBILE_STAGES.findIndex((s) => s.world === world), stages);
}

/** Keeps only valid records from a saved profile */
export function readStages(raw: unknown): MobileProgress['stages'] {
  if (!raw || typeof raw !== 'object') return {};
  return Object.fromEntries(
    Object.entries(raw as Record<string, Partial<MobileRecord> | null>).flatMap(([id, r]) =>
      r && [r.stars, r.bestWpm, r.bestAccuracy].every((n) => typeof n === 'number' && Number.isFinite(n))
        ? [[id, { stars: r.stars!, bestWpm: r.bestWpm!, bestAccuracy: r.bestAccuracy! }]]
        : []
    )
  );
}

export function readProfile(raw: string | null, defaults: MobileProfile): MobileProfile {
  try {
    const saved = JSON.parse(raw ?? 'null') as Partial<MobileProfile> | null;
    if (!saved || typeof saved !== 'object') return defaults;
    return {
      stages: readStages(saved.stages),
      animal: typeof saved.animal === 'string' ? saved.animal : defaults.animal,
      lang: saved.lang === 'en' || saved.lang === 'es' ? saved.lang : defaults.lang,
      theme: saved.theme === 'light' || saved.theme === 'midnight' ? saved.theme : defaults.theme,
      sound: saved.sound === 'off' ? 'off' : defaults.sound,
    };
  } catch {
    return defaults;
  }
}

function deviceDefaults(): MobileProfile {
  return {
    stages: {},
    animal: 'turtle',
    lang: navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es',
    theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'midnight' : 'light',
    sound: 'mechanical',
  };
}

export function loadMobileProfile(): MobileProfile {
  const defaults = deviceDefaults();
  try {
    return readProfile(window.localStorage.getItem(MOBILE_STORAGE_KEY), defaults);
  } catch {
    return defaults;
  }
}

export function saveMobileProfile(profile: MobileProfile): void {
  try {
    window.localStorage.setItem(MOBILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Private mode or full storage: the game still works, it just does not save
  }
}
