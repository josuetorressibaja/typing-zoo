import React from 'react';
import { Language } from '../types';
import { keySteps } from './keys';
import { MOBILE_I18N } from './strings';

/** How to reach the special characters of a stage, for the stage card */
export const KeyTips: React.FC<{ lang: Language; text: string }> = ({ lang, text }) => {
  const t = MOBILE_I18N[lang];
  const chars = [...new Set(text)].map((ch) => ({ ch, ...keySteps(ch) }));
  const digits = chars.some((c) => /\d/.test(c.ch));
  const tips = [
    { key: '⇧', on: chars.filter((c) => c.shift).length > 0, chars: 'A B C', how: t.tipShift },
    { key: 'á', on: true, chars: chars.filter((c) => c.hold && !c.shift).map((c) => c.ch).sort().join(' '), how: t.tipHold },
    {
      key: '123',
      on: true,
      chars: [digits ? '0-9' : '', ...chars.filter((c) => c.symbols && !c.hold && !/\d/.test(c.ch)).map((c) => c.ch)]
        .filter(Boolean)
        .join(' '),
      how: t.tipSymbols,
    },
  ].filter((tip) => tip.on && tip.chars);

  return (
    <ul className="m-tips">
      {tips.map((tip) => (
        <li key={tip.key}>
          <kbd>{tip.key}</kbd>
          <span>
            <strong>{tip.chars}</strong>
            {tip.how}
          </span>
        </li>
      ))}
    </ul>
  );
};
