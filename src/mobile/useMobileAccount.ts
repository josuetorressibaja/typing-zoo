import { useCallback, useEffect, useRef, useState } from 'react';
import { createFirebaseBackend } from '../firebase/backend';
import { FIREBASE_CONFIG } from '../firebase/config';
import { useAccountDeletion } from '../components/DeleteAccount';
import { MobileProfile } from './progress';
import { MobileSync, SyncState } from './sync';

const OWNER_KEY = 'typingzoo_mobile_owner';

/** Connects the phone profile with the player's Google account */
export function useMobileAccount(
  profile: MobileProfile,
  setProfile: React.Dispatch<React.SetStateAction<MobileProfile>>
) {
  const [account, setAccount] = useState<SyncState>({ user: null, ready: false, failed: false });
  const latest = useRef(profile);
  const syncRef = useRef<MobileSync | null>(null);
  const { stages, animal } = profile;

  useEffect(() => {
    latest.current = profile;
  }, [profile]);

  useEffect(() => {
    if (!FIREBASE_CONFIG) return;
    if (!syncRef.current) {
      syncRef.current = new MobileSync(
        createFirebaseBackend(FIREBASE_CONFIG, () => (document.documentElement.lang === 'en' ? 'Player' : 'Jugador')),
        {
          get: () => ({ stages: latest.current.stages, animal: latest.current.animal }),
          set: (progress) => {
            latest.current = { ...latest.current, ...progress };
            setProfile((p) => ({ ...p, ...progress }));
          },
          getOwner: () => window.localStorage.getItem(OWNER_KEY),
          setOwner: (uid) =>
            uid ? window.localStorage.setItem(OWNER_KEY, uid) : window.localStorage.removeItem(OWNER_KEY),
        },
        setAccount
      );
    }
    const sync = syncRef.current;
    void sync.start();
    // Phones may close a page in the background without warning, so save before that
    const onHidden = () => document.hidden && void sync.flush();
    document.addEventListener('visibilitychange', onHidden);
    return () => document.removeEventListener('visibilitychange', onHidden);
  }, [setProfile]);

  useEffect(() => syncRef.current?.changed(), [stages, animal]);

  const signIn = useCallback(() => {
    syncRef.current?.signIn().catch((e: { code?: string }) => {
      // Closing Google's window is not an error
      if (!/popup-closed|cancelled-popup/.test(e?.code ?? '')) setAccount((a) => ({ ...a, failed: true }));
    });
  }, []);
  const signOut = useCallback(() => {
    syncRef.current?.signOut().catch(() => setAccount((a) => ({ ...a, failed: true })));
  }, []);

  const runDeletion = useCallback(async () => {
    await syncRef.current?.deleteAccount();
    // This phone may also hold a copy of the computer game's progress
    window.localStorage.removeItem('typingzoo_profile_v1');
    window.localStorage.removeItem('mecanografiate_profile_v1');
  }, []);
  const { deletion, deleteAccount } = useAccountDeletion(runDeletion, Boolean(account.user));

  return { account, signIn, signOut, deletion, deleteAccount };
}
