import { describe, expect, it } from 'vitest';
import { ANIMALS } from '../data/animals';
import { FINAL_WORLD, WORLD_IDS } from '../data/worlds';
import { Language } from '../types';
import { activeAnimal, CHEETAH_WPM, MOBILE_ANIMALS, newAnimals } from './animals';
import { keySteps, thumbFor } from './keys';
import {
  currentStageIndex,
  gradeMobile,
  isStageOpen,
  isWorldOpen,
  MobileProfile,
  MobileRecord,
  readProfile,
  recordResult,
} from './progress';
import { MOBILE_STAGES, stageText, worldStages } from './stages';

const LANGS: Language[] = ['es', 'en'];
const EMPTY: MobileProfile = { stages: {}, animal: 'turtle', lang: 'es', theme: 'light', sound: 'mechanical' };
const clearedUpTo = (count: number, record: MobileRecord = { stars: 1, bestWpm: 20, bestAccuracy: 90 }) =>
  Object.fromEntries(MOBILE_STAGES.slice(0, count).map((s) => [s.id, record]));

/** What each world may ask for: new kinds of characters arrive one world at a time */
const allowed = (world: number, lang: Language) => {
  const letters = lang === 'es' ? 'a-zñ' : 'a-z';
  if (world <= 3) return new RegExp(`^[${letters}]+$`);
  if (world === 4) return new RegExp(lang === 'es' ? '^[A-Za-zñÑ.,?!¿¡]+$' : '^[A-Za-z.,?!]+$');
  if (world === 5) return new RegExp(lang === 'es' ? `^[A-Za-zñÑáéíóúüÁÉÍÓÚ.,?!¿¡"'-]+$` : `^[A-Za-z.,?!"'-]+$`);
  return lang === 'es' ? /^[\x21-\x7eñÑáéíóúüÁÉÍÓÚ¿¡]+$/ : /^[\x21-\x7e]+$/;
};

describe('mobile stages', () => {
  it('have unique ids and codes, in world order, and every world ends with its only boss', () => {
    expect(new Set(MOBILE_STAGES.map((s) => s.id)).size).toBe(MOBILE_STAGES.length);
    expect(new Set(MOBILE_STAGES.map((s) => s.code)).size).toBe(MOBILE_STAGES.length);
    expect([...new Set(MOBILE_STAGES.map((s) => s.world))]).toEqual(WORLD_IDS);
    WORLD_IDS.forEach((w) => {
      const modes = worldStages(w).map((s) => s.mode);
      expect(modes.indexOf('boss')).toBe(modes.length - 1);
    });
  });

  it('keeps the ids that players already have saved', () => {
    expect(worldStages(1).map((s) => s.id)).toEqual([
      'm1-left', 'm1-right', 'm1-alternate', 'm1-space', 'm1-dash', 'm1-chat', 'm1-boss',
    ]);
  });

  it.each(MOBILE_STAGES.flatMap((s) => LANGS.map((l) => [s.code, l, s] as const)))(
    '%s (%s) can be typed on a phone and trains what it says',
    (_, lang, stage) => {
      const text = stageText(stage, lang);
      const list = text.split(' ');
      // Split on single spaces, so a double space would leave an empty word here
      list.forEach((w) => expect(w).toMatch(allowed(stage.world, lang)));
      // iPhones turn two hyphens and three dots into other characters
      expect(text).not.toMatch(/--|\.\.\./);
      expect(text.length).toBeLessThan(190);
      const words = list.map((w) => [...w].map(thumbFor));
      if (stage.only) words.flat().forEach((t) => expect(t).toBe(stage.only));
      if (stage.alternates) {
        words.forEach((w, i) => w.forEach((t, c) => c > 0 && expect(t, list[i]).not.toBe(w[c - 1])));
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

describe('key steps', () => {
  it('knows the thumb and the extra taps of every kind of character', () => {
    expect(thumbFor('É')).toBe('left');
    expect(thumbFor('ñ')).toBe('right');
    expect(thumbFor('5')).toBeNull();
    expect(keySteps('a')).toEqual({ shift: false, hold: null, symbols: false });
    expect(keySteps('Ñ')).toEqual({ shift: true, hold: null, symbols: false });
    expect(keySteps('É')).toEqual({ shift: true, hold: 'e', symbols: false });
    expect(keySteps('ü')).toEqual({ shift: false, hold: 'u', symbols: false });
    expect(keySteps('¿')).toEqual({ shift: false, hold: '?', symbols: true });
    expect(keySteps('%')).toEqual({ shift: false, hold: null, symbols: true });
    expect(keySteps('.')).toEqual({ shift: false, hold: null, symbols: false });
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

  it('opens a world when the boss before it is beaten', () => {
    const size = worldStages(1).length;
    expect(isWorldOpen(1, {})).toBe(true);
    expect(isWorldOpen(2, clearedUpTo(size - 1))).toBe(false);
    expect(isWorldOpen(2, clearedUpTo(size))).toBe(true);
    expect(isWorldOpen(3, clearedUpTo(size))).toBe(false);
  });

  it('survives missing or broken saved data', () => {
    expect(readProfile(null, EMPTY)).toEqual(EMPTY);
    expect(readProfile('{oops', EMPTY)).toEqual(EMPTY);
    expect(readProfile('{"lang":"fr","sound":"off"}', EMPTY)).toEqual({ ...EMPTY, sound: 'off' });
    expect(readProfile('{"stages":{"a":null,"b":{"stars":"3"}}}', EMPTY)).toEqual(EMPTY);
  });
});

describe('mobile companions', () => {
  it('are the same ones as in the computer game, with the same names', () => {
    expect(Object.fromEntries(MOBILE_ANIMALS.map((a) => [a.id, a.name]))).toEqual(
      Object.fromEntries(ANIMALS.map((a) => [a.id, a.name]))
    );
  });

  it('join with every world, for speed and for all the stars', () => {
    const size = worldStages(1).length;
    expect(MOBILE_ANIMALS.filter((a) => a.unlocked({})).map((a) => a.id)).toEqual(['turtle']);
    expect(newAnimals(clearedUpTo(size - 1), clearedUpTo(size)).map((a) => a.id)).toEqual(['toucan']);
    const fast = { ...clearedUpTo(size - 1), 'm1-boss': { stars: 3, bestWpm: CHEETAH_WPM, bestAccuracy: 98 } };
    expect(newAnimals(clearedUpTo(size), fast).map((a) => a.id)).toEqual(['cheetah']);
    const main = MOBILE_STAGES.filter((s) => s.world <= FINAL_WORLD).length;
    const perfect = clearedUpTo(main, { stars: 3, bestWpm: 20, bestAccuracy: 100 });
    expect(MOBILE_ANIMALS.filter((a) => !a.unlocked(perfect)).map((a) => a.id)).toEqual(['cheetah', 'dino']);
  });

  it('go back to the turtle when the saved one is locked', () => {
    expect(activeAnimal({ animal: 'lion', stages: {} })).toBe('turtle');
    expect(activeAnimal({ animal: 'toucan', stages: clearedUpTo(7) })).toBe('toucan');
  });
});
