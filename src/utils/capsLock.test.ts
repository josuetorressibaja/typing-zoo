import { describe, expect, it } from 'vitest';
import { undoCapsLock } from './capsLock';

describe('undoCapsLock', () => {
  it('counts the right key in the wrong case as right', () => {
    expect(undoCapsLock('SD LK', 0, 'sd lk ds')).toBe('sd lk');
    expect(undoCapsLock('ñÁ', 0, 'Ñá')).toBe('Ñá');
  });

  it('leaves real mistakes and what was already typed alone', () => {
    expect(undoCapsLock('SF', 1, 'sd')).toBe('SF');
    expect(undoCapsLock('sX ', 1, 'sd ')).toBe('sX ');
  });
});
