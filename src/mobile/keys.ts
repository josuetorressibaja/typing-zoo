import { Language } from '../types';

export type Thumb = 'left' | 'right';

/** Letter keys of a phone keyboard, row by row */
export const PHONE_ROWS: Record<Language, string[]> = {
  es: ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm'],
  en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
};

const LEFT_KEYS = 'qwertasdfgzxcv';
const RIGHT_KEYS = 'yuiophjklñbnm';

/** The letter key behind a character: É is on E. Anything that is not a letter stays the same */
export function letterKey(ch: string): string {
  const lower = ch.toLowerCase();
  return lower === 'ñ' ? lower : lower.normalize('NFD')[0];
}

/** The thumb that presses a letter, or null for the space bar, numbers and symbols */
export function thumbFor(ch: string): Thumb | null {
  const key = letterKey(ch);
  if (LEFT_KEYS.includes(key)) return 'left';
  if (RIGHT_KEYS.includes(key)) return 'right';
  return null;
}

/** What a character needs besides one tap on the letters page */
export interface KeySteps {
  shift: boolean;
  /** Key to hold down until the character shows up */
  hold: string | null;
  /** It is on the numbers and symbols page */
  symbols: boolean;
}

/** Period and comma count as plain keys: many keyboards show them next to the space bar */
export function keySteps(ch: string): KeySteps {
  if (thumbFor(ch)) {
    const key = letterKey(ch);
    return { shift: ch !== ch.toLowerCase(), hold: ch.toLowerCase() === key ? null : key, symbols: false };
  }
  const hold = ch === '¿' ? '?' : ch === '¡' ? '!' : null;
  return { shift: false, hold, symbols: !' .,'.includes(ch) };
}
