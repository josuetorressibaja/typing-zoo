import { useEffect, useState } from 'react';

/**
 * Follows the part of the page the phone keyboard leaves visible. iPhones do not shrink the
 * page when the keyboard opens, so the play screen is placed with these CSS variables.
 * Returns whether the keyboard looks open.
 */
export function useKeyboardViewport(): boolean {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const vv = window.visualViewport;
    let tallest = 0;
    let width = 0;
    const update = () => {
      const height = vv?.height ?? window.innerHeight;
      const root = document.documentElement.style;
      root.setProperty('--vv-height', `${height}px`);
      root.setProperty('--vv-top', `${vv?.offsetTop ?? 0}px`);
      // Turning the phone changes both sizes, so the reference starts again
      if (window.innerWidth !== width) tallest = 0;
      width = window.innerWidth;
      tallest = Math.max(tallest, height, window.innerHeight);
      setOpen(height < tallest * 0.8);
    };
    update();
    const target: EventTarget = vv ?? window;
    target.addEventListener('resize', update);
    target.addEventListener('scroll', update);
    return () => {
      target.removeEventListener('resize', update);
      target.removeEventListener('scroll', update);
    };
  }, []);

  return open;
}
