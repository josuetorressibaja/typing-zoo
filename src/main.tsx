import React, { Suspense, lazy, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { isEditorUnlocked } from './data/animals';
import { loadProfile } from './utils/gamification';
import { sandboxSession } from './utils/sandbox';
import './index.css';

// The sprite editor lives at #editor and loads on demand, so players never download it
const SpriteEditor = lazy(() => import('./components/SpriteEditor'));

// It is the reward for 3 stars on every stage; free exploration and `npm run dev` open it too
const canOpenEditor = () =>
  import.meta.env.DEV || sandboxSession.on || isEditorUnlocked(loadProfile().lessonProgress);

const isEditorHash = () => {
  if (window.location.hash !== '#editor') return false;
  if (canOpenEditor()) return true;
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
  return false;
};

const Root: React.FC = () => {
  const [editor, setEditor] = useState(isEditorHash);

  useEffect(() => {
    const onHash = () => setEditor(isEditorHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (!editor) return <App />;
  return (
    <Suspense fallback={null}>
      <SpriteEditor />
    </Suspense>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
