import { describe, expect, it } from 'vitest';
import { applyValue, correctChars, EMPTY_TYPING, expectedChar, getScore, isFinished, TypingState } from './typing';

const TEXT = 'hola mi casa';
const type = (values: string[], from: TypingState = EMPTY_TYPING) =>
  values.reduce((state, v) => applyValue(state, v, TEXT).state, from);
/** Every value the field goes through when a text is typed letter by letter */
const steps = (text: string, start = '') => [...text].map((_, i) => start + text.slice(0, i + 1));

describe('typing on a phone keyboard', () => {
  it('counts a clean run and ends on the last letter', () => {
    const state = type(steps(TEXT));
    expect(state).toEqual({ typed: TEXT, presses: 12, hits: 12 });
    expect(isFinished(state.typed, TEXT)).toBe(true);
    expect(isFinished('hola mi cas', TEXT)).toBe(false);
    expect(getScore(state, TEXT, 12)).toEqual({ wpm: 12, accuracy: 100 });
  });

  it('lets the player delete and fix, but remembers the mistake', () => {
    const state = type(['h', 'hp', 'h', 'ho']);
    expect(state).toEqual({ typed: 'ho', presses: 3, hits: 2 });
  });

  it('keeps a missing or an extra letter inside its own word', () => {
    expect(expectedChar('hla ', TEXT)).toBe('m');
    expect(expectedChar('holaaa', TEXT)).toBe(' ');
    expect(correctChars('hla mi ', TEXT)).toBe(4);
  });

  it('ignores repeated spaces and accepts non-breaking ones', () => {
    const state = type([...steps('hola'), 'hola\u00a0', 'hola\u00a0 ']);
    expect(state.presses).toBe(5);
    expect(expectedChar(state.typed, TEXT)).toBe('m');
  });

  it('undoes autocorrect but keeps the space that caused it', () => {
    const before = type(steps('hola m'));
    const change = applyValue(type(['hola mi'], before), 'hola Mía ', TEXT);
    expect(change.assisted).toBe(true);
    expect(change.state.typed).toBe('hola mi ');
    expect(change.state.hits).toBe(8);
  });

  it('rejects swiped, pasted and suggested words', () => {
    expect(applyValue(EMPTY_TYPING, 'hola', TEXT)).toMatchObject({ assisted: true, state: { typed: '', presses: 0 } });
    const space = type(steps('hola '));
    expect(applyValue(space, 'hola mi ', TEXT)).toMatchObject({ assisted: true, state: { typed: 'hola ' } });
    // A suggestion that completes a half-typed word only leaves the space
    expect(applyValue(type(steps('ho')), 'hola ', TEXT)).toMatchObject({ assisted: true, missed: true, state: { typed: 'ho ' } });
  });

  it('accepts two letters in one event only when both are right', () => {
    expect(applyValue(EMPTY_TYPING, 'ho', TEXT)).toMatchObject({ assisted: false, state: { typed: 'ho', hits: 2 } });
    expect(applyValue(EMPTY_TYPING, 'hx', TEXT)).toMatchObject({ assisted: true, state: { typed: '' } });
  });

  it('accepts an accent picked with a long press', () => {
    const state = applyValue({ typed: 'mi', presses: 2, hits: 2 }, 'mí', 'mí').state;
    expect(state.typed).toBe('mí');
  });
});

describe('phone punctuation', () => {
  const type = (text: string, from = EMPTY_TYPING, target = text) =>
    [...text].reduce((s, ch) => applyValue(s, s.typed + ch, target).state, from);

  it('accepts curly quotes and accents written as two characters', () => {
    const target = '"it\'s" café';
    let s = applyValue(EMPTY_TYPING, '“', target).state;
    expect(s).toMatchObject({ typed: '"', hits: 1 });
    s = applyValue(s, '“i', target).state;
    s = applyValue(s, '“it', target).state;
    s = applyValue(s, '“it’', target).state;
    expect(s).toMatchObject({ typed: '"it\'', hits: 4 });
    expect(applyValue(type('caf', EMPTY_TYPING, 'café'), 'cafe\u0301', 'café').state).toMatchObject({ typed: 'café', hits: 4 });
  });

  it('keeps the mark that triggered an autocorrection, but not the correction', () => {
    const target = 'hola, ana.';
    const change = applyValue(type('hoal', EMPTY_TYPING, target), 'hola,', target);
    expect(change).toMatchObject({ assisted: true, state: { typed: 'hoal,' } });
  });

  it('rejects the period that a double space writes', () => {
    const s = type('hola ', EMPTY_TYPING, 'hola. ana');
    expect(applyValue(s, 'hola. ', 'hola. ana')).toMatchObject({ assisted: true, state: { typed: 'hola ' } });
  });
});
