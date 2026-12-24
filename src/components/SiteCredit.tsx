import React from 'react';
import { Language } from '../types';

export const AUTHOR_NAME = 'Josué Torres Sibaja';
export const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/josuetorressibaja/';

/** "Created by" line on the title screen, linking to the author's LinkedIn as in his other projects */
export const SiteCredit: React.FC<{ lang: Language }> = ({ lang }) => (
  <p className="title-credit">
    {lang === 'es' ? 'Creado por ' : 'Created by '}
    <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener">
      {AUTHOR_NAME}
    </a>
  </p>
);
