import React from 'react';
import { Language } from '../types';

const AUTHOR_NAME = 'Josué Torres Sibaja';
const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/josuetorressibaja/';

/** "Created by" line linking to the author's LinkedIn, as in his other projects */
export const SiteCredit: React.FC<{ lang: Language; className?: string; withName?: boolean }> = ({
  lang,
  className = 'site-credit',
  withName = false,
}) => (
  <p className={className}>
    {withName && 'Typing Zoo · '}
    {lang === 'es' ? 'Creado por ' : 'Created by '}
    <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener">
      {AUTHOR_NAME}
    </a>
  </p>
);
