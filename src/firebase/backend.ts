import type { MobileProgress } from '../mobile/progress';
import type { UserProfileState } from '../types';
import type { FirebaseWebConfig } from './config';
import { updateExisting } from './updateExisting';

export interface AccountUser {
  uid: string;
  name: string;
  photoURL: string | null;
}

/** What users/{uid} holds in Firestore */
export interface AccountDoc {
  name?: string;
  photoURL?: string | null;
  /**
   * Each version of the game writes only its own fields: the computer game the profile itself,
   * and the phone game `mobile`. Saves are merged field by field, so they never erase each other.
   */
  profile?: Partial<UserProfileState> & { mobile?: MobileProgress };
  createdAt?: number;
  updatedAt?: number;
}

export interface AccountBackend {
  init(): Promise<void>;
  onAuth(cb: (user: AccountUser | null) => void): void;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
  load(uid: string): Promise<AccountDoc | null>;
  /** Creates the player's document or adds to it. Only for signing in */
  save(uid: string, data: AccountDoc): Promise<void>;
  /** Adds to the document, and rejects with 'not-found' if the account was deleted meanwhile */
  update(uid: string, data: AccountDoc): Promise<void>;
  /** Google confirms it is the same player. Deleting an account needs a recent sign-in */
  reauthenticate(): Promise<void>;
  /** Deletes the player's document and then their account */
  deleteAccount(uid: string): Promise<void>;
}

// Real backend: the modular Firebase SDK. Vite splits it into its own chunks,
// which are only downloaded when a config exists (init runs).
export function createFirebaseBackend(config: FirebaseWebConfig, fallbackName: () => string): AccountBackend {
  let A: typeof import('firebase/auth') | null = null;
  let F: typeof import('firebase/firestore/lite') | null = null;
  let auth: import('firebase/auth').Auth | null = null;
  let db: import('firebase/firestore/lite').Firestore | null = null;

  return {
    async init() {
      const [app, authSdk, firestore] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        // The profile is read and written as a whole document, so Firestore Lite is enough
        import('firebase/firestore/lite'),
      ]);
      A = authSdk;
      F = firestore;
      const fbApp = app.initializeApp(config);
      auth = A.getAuth(fbApp);
      db = F.getFirestore(fbApp);
    },
    onAuth(cb) {
      A!.onAuthStateChanged(auth!, (u) =>
        cb(u ? { uid: u.uid, name: u.displayName || fallbackName(), photoURL: u.photoURL || null } : null)
      );
    },
    async signIn() {
      const provider = new A!.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        await A!.signInWithPopup(auth!, provider);
      } catch (e) {
        // Popups are often blocked on phones: fall back to a full-page redirect
        const code = (e as { code?: string } | null)?.code;
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
          await A!.signInWithRedirect(auth!, provider);
        } else {
          throw e;
        }
      }
    },
    signOut() {
      return A!.signOut(auth!);
    },
    async load(uid) {
      const snap = await F!.getDoc(F!.doc(db!, 'users', uid));
      return snap.exists() ? (snap.data() as AccountDoc) : null;
    },
    save(uid, data) {
      return F!.setDoc(F!.doc(db!, 'users', uid), data, { merge: true });
    },
    async update(uid, data) {
      await updateExisting(F!, F!.doc(db!, 'users', uid), data);
    },
    async reauthenticate() {
      const user = auth!.currentUser!;
      const provider = new A!.GoogleAuthProvider();
      if (user.email) provider.setCustomParameters({ login_hint: user.email });
      await A!.reauthenticateWithPopup(user, provider);
    },
    async deleteAccount(uid) {
      // The document goes first: without the account, nobody would be allowed to delete it
      await F!.deleteDoc(F!.doc(db!, 'users', uid));
      await A!.deleteUser(auth!.currentUser!);
    },
  };
}
