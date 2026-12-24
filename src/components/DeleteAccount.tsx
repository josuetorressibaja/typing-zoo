import React, { useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Language } from '../types';

export const PRIVACY_URL = '/privacy/';

export type DeletionState = 'idle' | 'busy' | 'done' | 'failed' | 'other-account';

/** Runs the deletion and tells how it went. Closing Google's window just cancels it */
export function useAccountDeletion(run: () => Promise<void>, signedIn: boolean) {
  const [deletion, setDeletion] = useState<DeletionState>('idle');

  const deleteAccount = useCallback(async () => {
    setDeletion('busy');
    try {
      await run();
      setDeletion('done');
    } catch (e) {
      const code = (e as { code?: string } | null)?.code ?? '';
      if (/popup-closed|cancelled-popup/.test(code)) setDeletion('idle');
      else setDeletion(code === 'auth/user-mismatch' ? 'other-account' : 'failed');
    }
  }, [run]);

  // Signing in again starts over
  useEffect(() => {
    if (signedIn) setDeletion((d) => (d === 'done' ? 'idle' : d));
  }, [signedIn]);

  return { deletion, deleteAccount };
}

const TEXT = {
  es: {
    ask: 'Borrar mi cuenta',
    warning:
      'Se borrarán tu cuenta y todo tu progreso, el de computadora y el de celular. No se puede deshacer. Google te pedirá confirmar que eres tú.',
    yes: 'Sí, borrar todo',
    no: 'Cancelar',
    busy: 'Borrando…',
    done: 'Listo: tu cuenta y tu progreso se borraron.',
    failed: 'No se pudo terminar de borrar tu cuenta. Revisa tu conexión e inténtalo de nuevo.',
    'other-account': 'Elegiste otra cuenta de Google. Elige la misma con la que iniciaste sesión.',
    privacy: 'Privacidad',
  },
  en: {
    ask: 'Delete my account',
    warning:
      'Your account and all your progress, on computer and on phone, will be deleted. This cannot be undone. Google will ask you to confirm it is you.',
    yes: 'Yes, delete everything',
    no: 'Cancel',
    busy: 'Deleting…',
    done: 'Done: your account and your progress were deleted.',
    failed: 'Your account could not be fully deleted. Check your connection and try again.',
    'other-account': 'You picked another Google account. Pick the one you signed in with.',
    privacy: 'Privacy',
  },
};

interface DeleteAccountProps {
  lang: Language;
  signedIn: boolean;
  deletion: DeletionState;
  onDelete: () => void;
  /** Each version of the game has its own button styles */
  buttonClass: string;
  dangerClass: string;
}

/** Privacy link and, for signed-in players, the button that deletes their account */
export const DeleteAccount: React.FC<DeleteAccountProps> = ({
  lang,
  signedIn,
  deletion,
  onDelete,
  buttonClass,
  dangerClass,
}) => {
  const t = TEXT[lang];
  const [confirming, setConfirming] = useState(false);
  const busy = deletion === 'busy';

  useEffect(() => {
    if (!signedIn) setConfirming(false);
  }, [signedIn]);

  return (
    <div className="delete-account">
      {signedIn && confirming && (
        <div className="delete-account-confirm" role="group" aria-label={t.ask}>
          <p>{t.warning}</p>
          <button type="button" className={dangerClass} onClick={onDelete} disabled={busy}>
            {busy ? t.busy : t.yes}
          </button>
          <button type="button" className={buttonClass} onClick={() => setConfirming(false)} disabled={busy} autoFocus>
            {t.no}
          </button>
        </div>
      )}
      {(deletion === 'failed' || deletion === 'other-account') && <p role="alert">{t[deletion]}</p>}
      {deletion === 'done' && !signedIn && <p role="status">{t.done}</p>}
      <div className="delete-account-links">
        <a href={`${PRIVACY_URL}#${lang}`} target="_blank" rel="noopener">
          {t.privacy}
        </a>
        {signedIn && !confirming && (
          <button type="button" onClick={() => setConfirming(true)}>
            <Trash2 size={14} />
            {t.ask}
          </button>
        )}
      </div>
    </div>
  );
};
