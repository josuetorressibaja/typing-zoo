import React from 'react';
import { Language } from '../types';
import { PHONE_ROWS, Thumb, thumbFor } from './stages';
import { MOBILE_I18N } from './strings';

/** A small phone keyboard split by thumb, for the stage card */
export const ThumbKeyboard: React.FC<{ lang: Language; only?: Thumb }> = ({ lang, only }) => {
  const t = MOBILE_I18N[lang];
  return (
    <figure className="m-thumbs">
      <div className="m-thumb-keys" aria-hidden="true">
        {PHONE_ROWS[lang].map((row) => (
          <div key={row}>
            {[...row].map((key) => {
              const thumb = thumbFor(key);
              return (
                <kbd key={key} className={`m-key ${thumb} ${only && only !== thumb ? 'resting' : ''}`}>
                  {key}
                </kbd>
              );
            })}
          </div>
        ))}
      </div>
      <figcaption>
        <span className={`m-thumb-name left ${only === 'right' ? 'resting' : ''}`}>{t.left}</span>
        <span className={`m-thumb-name right ${only === 'left' ? 'resting' : ''}`}>{t.right}</span>
      </figcaption>
    </figure>
  );
};
