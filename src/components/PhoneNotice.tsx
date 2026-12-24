import React, { useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { Language } from '../types';

const DISMISSED_KEY = 'typingzoo_phone_notice';
/** Touch screens the size of a phone, held either way. Tablets and touch laptops are bigger */
const PHONE = '(pointer: coarse) and (max-width: 640px), (pointer: coarse) and (max-height: 480px)';

function shouldShow(): boolean {
  try {
    return window.matchMedia(PHONE).matches && !window.localStorage.getItem(DISMISSED_KEY);
  } catch {
    return false;
  }
}

/** Tells phone players that there is a version made for them, without sending them there */
export const PhoneNotice: React.FC<{ lang: Language }> = ({ lang }) => {
  const [open, setOpen] = useState(shouldShow);
  if (!open) return null;
  const es = lang === 'es';

  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // It will show up again next time
    }
  };

  return (
    <aside className="phone-notice">
      <Smartphone size={26} aria-hidden="true" />
      <p>
        {es ? '¿Estás en el cel? Hay una versión para escribir con los pulgares.' : 'On your phone? There is a version for typing with your thumbs.'}
        <a href="/mobile/">{es ? 'Ir a la versión móvil' : 'Go to the mobile version'}</a>
      </p>
      <button type="button" onClick={dismiss} aria-label={es ? 'Cerrar aviso' : 'Close notice'}>
        <X size={18} />
      </button>
    </aside>
  );
};
