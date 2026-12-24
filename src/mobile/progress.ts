import { Language, SoundProfile, ThemeId } from '../types';
import { MOBILE_STAGES, MobileStage } from './stages';
import { MobileScore } from './typing';

/** Thumb typing is not comparable with ten fingers, so it has its own progress */
export const MOBILE_STORAGE_KEY = 'typingzoo_mobile_v1';

export interface MobileRecord {
  stars: number;
  bestWpm: number;
  bestAccuracy: number;
}

export interface MobileProfile {
  /** Cleared stages only */
  stages: Record<string, MobileRecord>;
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
  const old = profile.stages[stageId];
  return {
    ...profile,
    stages: {
      ...profile.stages,
      [stageId]: {
        stars: Math.max(old?.stars ?? 0, result.stars),
        bestWpm: Math.max(old?.bestWpm ?? 0, result.wpm),
        bestAccuracy: Math.max(old?.bestAccuracy ?? 0, result.accuracy),
      },
    },
  };
}

export function isStageOpen(index: number, stages: MobileProfile['stages']): boolean {
  return index === 0 || Boolean(stages[MOBILE_STAGES[index]?.id] || stages[MOBILE_STAGES[index - 1]?.id]);
}

/** The first open stage that is not cleared, or the last one when all are */
export function currentStageIndex(stages: MobileProfile['stages']): number {
  const next = MOBILE_STAGES.findIndex((s) => !stages[s.id]);
  return next === -1 ? MOBILE_STAGES.length - 1 : next;
}

export function readProfile(raw: string | null, defaults: MobileProfile): MobileProfile {
  try {
    const saved = JSON.parse(raw ?? 'null') as Partial<MobileProfile> | null;
    if (!saved || typeof saved !== 'object') return defaults;
    return {
      stages: saved.stages && typeof saved.stages === 'object' ? saved.stages : {},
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
