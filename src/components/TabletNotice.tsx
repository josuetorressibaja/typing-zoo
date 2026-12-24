import React, { useState } from 'react';
import { Tablet } from 'lucide-react';
import { Language } from '../types';
import { isTablet } from '../utils/phone';

const HAS_KEYBOARD_KEY = 'typingzoo_tablet_keyboard';

function shouldAsk(): boolean {
  try {
    return isTablet() && !window.localStorage.getItem(HAS_KEYBOARD_KEY);
  } catch {
    return false;
  }
}

/** A tablet may have a physical keyboard or not, and only the player knows: asks which version they need */
export const TabletNotice: React.FC<{ lang: Language }> = ({ lang }) => {
  const [open, setOpen] = useState(shouldAsk);
  if (!open) return null;
  const es = lang === 'es';

  const stay = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(HAS_KEYBOARD_KEY, '1');
    } catch {
      // It will ask again next time
    }
  };

  return (
    <aside className="tablet-notice">
      <Tablet size={26} aria-hidden="true" />
      <p>
        <strong>{es ? '¿Tu tablet tiene teclado físico?' : 'Does your tablet have a physical keyboard?'}</strong>{' '}
        {es
          ? 'Esta versión lo necesita. La táctil usa el teclado de la pantalla.'
          : 'This version needs one. The touch version uses the on-screen keyboard.'}
      </p>
      <div>
        <a className="btn-dark-secondary" href="/mobile/">
          {es ? 'No, ir a la táctil' : 'No, go to the touch version'}
        </a>
        <button type="button" className="btn-dark-secondary" onClick={stay}>
          {es ? 'Sí, jugar aquí' : 'Yes, play here'}
        </button>
      </div>
    </aside>
  );
};
