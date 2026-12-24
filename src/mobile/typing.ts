/**
 * Reads what a phone keyboard writes. Phones do not send reliable key events, so the game
 * watches the whole text of a hidden field and works out what changed. The field is never
 * cleared in the middle of a stage, because that confuses the keyboard's own word memory.
 *
 * Words are matched one by one: a missing or an extra letter only affects its own word.
 */
export interface TypingState {
  typed: string;
  /** Characters typed, without counting deletions */
  presses: number;
  hits: number;
}

export interface TypingChange {
  state: TypingState;
  /** The last character typed was wrong */
  missed: boolean;
  /** The keyboard wrote more than one letter by itself (autocorrect, a suggestion or a swipe) */
  assisted: boolean;
}

export const EMPTY_TYPING: TypingState = { typed: '', presses: 0, hits: 0 };

/**
 * Phones may write non-breaking spaces or line breaks where the player pressed space, curly
 * quotes where they pressed straight ones, and accents as two separate characters.
 */
export const normalizeText = (value: string) =>
  value.normalize('NFC').replace(/\s/g, ' ').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

const isLetter = (ch: string | undefined) => ch !== undefined && /\p{L}/u.test(ch);

/** Words typed so far. The last one is still being typed, and it is empty right after a space */
export function typedWords(typed: string): string[] {
  return typed.replace(/^ +/, '').replace(/ +/g, ' ').split(' ');
}

/** The character that should come next, or null once the text is finished */
export function expectedChar(typed: string, target: string): string | null {
  const words = typedWords(typed);
  const goal = target.split(' ');
  const word = goal[words.length - 1];
  if (word === undefined) return null;
  const at = words[words.length - 1].length;
  if (at < word.length) return word[at];
  return words.length < goal.length ? ' ' : null;
}

export const isFinished = (typed: string, target: string) => expectedChar(typed, target) === null;

/** Letters in their right place, plus the space after every word that is completely right */
export function correctChars(typed: string, target: string): number {
  const goal = target.split(' ');
  const words = typedWords(typed);
  return words.reduce((sum, word, i) => {
    const right = [...word].filter((ch, c) => ch === goal[i]?.[c]).length;
    return sum + right + (i < words.length - 1 && word === goal[i] ? 1 : 0);
  }, 0);
}

function press(state: TypingState, base: string, ch: string, target: string): TypingChange {
  const next = base + ch;
  // A repeated space does nothing
  if (ch === ' ' && (base === '' || base.endsWith(' '))) {
    return { state: { ...state, typed: next }, missed: false, assisted: false };
  }
  const hit = expectedChar(base, target) === ch;
  return {
    state: { typed: next, presses: state.presses + 1, hits: state.hits + (hit ? 1 : 0) },
    missed: !hit,
    assisted: false,
  };
}

/**
 * Applies the new text of the field. When the keyboard wrote a word by itself, the returned
 * `typed` is what the player really typed, so the caller must write it back into the field.
 */
export function applyValue(state: TypingState, value: string, target: string): TypingChange {
  const raw = normalizeText(value);
  const prev = state.typed;
  const same = { state, missed: false, assisted: false };
  if (raw === prev) return same;

  let p = 0;
  while (p < raw.length && p < prev.length && raw[p] === prev[p]) p += 1;
  const inserted = raw.slice(p);

  if (inserted.length === 0) return { ...same, state: { ...state, typed: raw } };
  if (inserted.length === 1) return press(state, prev.slice(0, p), inserted, target);

  // Two fast thumbs can arrive in a single event: fine if both letters are the expected ones
  if (inserted.length === 2 && p === prev.length) {
    const first = press(state, prev, inserted[0], target);
    const second = press(first.state, first.state.typed, inserted[1], target);
    if (!first.missed && !second.missed) return second;
  }

  // Autocorrect changes the word when a space or a mark ends it: undo the change and keep that key
  const last = raw[raw.length - 1];
  if (isLetter(prev[prev.length - 1]) && (last === ' ' || (!isLetter(last) && !/\d/.test(last)))) {
    return { ...press(state, prev, last, target), assisted: true };
  }
  return { ...same, assisted: true };
}

export interface MobileScore {
  wpm: number;
  accuracy: number;
}

export function getScore(state: TypingState, target: string, seconds: number): MobileScore {
  return {
    wpm: seconds > 0 ? Math.round(correctChars(state.typed, target) / 5 / (seconds / 60)) : 0,
    accuracy: state.presses > 0 ? Math.round((state.hits / state.presses) * 100) : 100,
  };
}
