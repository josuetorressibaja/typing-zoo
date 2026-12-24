/**
 * With Caps Lock on, every letter arrives in the wrong case and counts as a mistake even though
 * the right key was pressed. Puts the letters typed from `from` on in the case the text asks for,
 * and leaves every other character alone, so real mistakes still count.
 */
export function undoCapsLock(value: string, from: number, target: string): string {
  const fixed = [...value.slice(from)].map((ch, i) => {
    const expected = target[from + i];
    return expected && ch !== expected && ch.toLowerCase() === expected.toLowerCase() ? expected : ch;
  });
  return value.slice(0, from) + fixed.join('');
}
