import { describe, expect, it } from 'vitest';
import { Language } from '../types';
import { currentStageIndex, gradeMobile, isStageOpen, MobileProfile, readProfile, recordResult } from './progress';
import { MOBILE_STAGES, stageText, thumbFor } from './stages';

const LANGS: Language[] = ['es', 'en'];
const EMPTY: MobileProfile = { stages: {}, lang: 'es', theme: 'light', sound: 'mechanical' };

describe('mobile stages', () => {
  it('have unique ids and codes, and end with the boss', () => {
    expect(new Set(MOBILE_STAGES.map((s) => s.id)).size).toBe(MOBILE_STAGES.length);
    expect(new Set(MOBILE_STAGES.map((s) => s.code)).size).toBe(MOBILE_STAGES.length);
    expect(MOBILE_STAGES[MOBILE_STAGES.length - 1].mode).toBe('boss');
  });

  it.each(MOBILE_STAGES.flatMap((s) => LANGS.map((l) => [s.code, l, s] as const)))(
    '%s (%s) only uses plain letters and trains the thumbs it says',
    (_, lang, stage) => {
      const text = stageText(stage, lang);
      expect(text).toMatch(lang === 'es' ? /^[a-zñ]+( [a-zñ]+)*$/ : /^[a-z]+( [a-z]+)*$/);
      const words = text.split(' ').map((w) => [...w].map(thumbFor));
      if (stage.only) words.flat().forEach((t) => expect(t).toBe(stage.only));
      if (stage.alternates) {
        words.forEach((w, i) => w.forEach((t, c) => c > 0 && expect(t, text.split(' ')[i]).not.toBe(w[c - 1])));
      }
    }
  );

  it.each(MOBILE_STAGES.filter((s) => s.mode !== 'standard'))('$code gives enough time below its target speed', (stage) => {
    LANGS.forEach((lang) => {
      const secondsAtTarget = (stageText(stage, lang).length / 5 / stage.targetWpm) * 60;
      expect(stage.timeLimitSec).toBeGreaterThan(secondsAtTarget);
    });
  });
});

describe('mobile progress', () => {
  const [first] = MOBILE_STAGES;

  it('grades by accuracy, speed and time', () => {
    expect(gradeMobile(first, { wpm: 60, accuracy: 60 })).toMatchObject({ passed: false, failedReason: 'accuracy' });
    expect(gradeMobile(first, { wpm: 60, accuracy: 100 }, true)).toMatchObject({ passed: false, failedReason: 'timeout' });
    expect(gradeMobile(first, { wpm: 5, accuracy: 100 }).stars).toBe(1);
    expect(gradeMobile(first, { wpm: 14, accuracy: 90 }).stars).toBe(2);
    expect(gradeMobile(first, { wpm: 30, accuracy: 97 }).stars).toBe(3);
  });

  it('opens stages one by one and keeps the best result', () => {
    expect(isStageOpen(0, {})).toBe(true);
    expect(isStageOpen(1, {})).toBe(false);
    let profile = recordResult(EMPTY, first.id, { wpm: 30, accuracy: 97, passed: true, stars: 3 });
    profile = recordResult(profile, first.id, { wpm: 20, accuracy: 99, passed: true, stars: 2 });
    expect(profile.stages[first.id]).toEqual({ stars: 3, bestWpm: 30, bestAccuracy: 99 });
    expect(isStageOpen(1, profile.stages)).toBe(true);
    expect(currentStageIndex(profile.stages)).toBe(1);
    expect(recordResult(EMPTY, first.id, { wpm: 9, accuracy: 10, passed: false, stars: 0 })).toBe(EMPTY);
  });

  it('survives missing or broken saved data', () => {
    expect(readProfile(null, EMPTY)).toEqual(EMPTY);
    expect(readProfile('{oops', EMPTY)).toEqual(EMPTY);
    expect(readProfile('{"lang":"fr","sound":"off"}', EMPTY)).toEqual({ ...EMPTY, sound: 'off' });
  });
});
