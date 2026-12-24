// Typing Zoo - Optional player accounts.
//
// Guests: the profile lives in localStorage on this device.
// Signed in (Google via Firebase Auth): the profile lives in Firestore at
// users/{uid} and follows the player to any device; this device keeps a copy so
// the game opens instantly. On sign-in the guest progress is merged into the
// account (nothing is lost); on sign-out the device starts again as a fresh
// guest, so shared computers stay private.
//
// The cloud part is a pluggable backend so it can be faked in tests.

import { UserProfileState } from '../types';
import type { AccountBackend, AccountDoc, AccountUser } from '../firebase/backend';
import {
  createDefaultProfile,
  loadProfile,
  normalizeProfile,
  saveProfile,
} from './gamification';
import { mergeProfiles } from './profileMerge';
import { withTimeout } from './withTimeout';
import { isDeletedAccount } from '../firebase/updateExisting';

export type { AccountBackend, AccountDoc, AccountUser } from '../firebase/backend';
export { createFirebaseBackend } from '../firebase/backend';

export interface GuestStore {
  read(): UserProfileState;
  write(profile: UserProfileState): void;
}

export const localGuestStore: GuestStore = {
  read: loadProfile,
  write: saveProfile,
};

export type AccountEvent =
  | { type: 'auth'; user: AccountUser | null; profile: UserProfileState; deleted?: boolean }
  | { type: 'error'; error: unknown };

/** Firestore refuses undefined fields, and JSON drops them */
function plain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** A fresh guest after signing out: no progress, but the device keeps its settings */
export function freshGuestProfile(previous: UserProfileState): UserProfileState {
  return {
    ...createDefaultProfile(),
    completedOnboarding: previous.completedOnboarding,
    settings: previous.settings,
  };
}

/** How long signing out waits for the last save */
export const SIGN_OUT_TIMEOUT_MS = 10000;

interface Timers {
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (id: unknown) => void;
}

export class Account {
  backend: AccountBackend | null;
  user: AccountUser | null = null;
  ready = false;
  error: unknown = null;
  private guest: GuestStore;
  private now: () => number;
  private saveDelay: number;
  private timers: Timers;
  private listeners: Array<(ev: AccountEvent, acc: Account) => void> = [];
  private saveTimer: unknown = null;
  private pending: UserProfileState | null = null;
  /** The latest save, which tells whether it reached the account */
  private saving: Promise<boolean> = Promise.resolve(true);
  private lastProfile: UserProfileState | null = null;
  private started = false;
  private deleting = false;
  /** The account no longer exists: it was deleted, probably on another device */
  private gone = false;

  constructor({
    backend = null,
    guest = localGuestStore,
    now = () => Date.now(),
    saveDelay = 1500,
    timers = {
      setTimeout: (fn: () => void, ms: number) => globalThis.setTimeout(fn, ms),
      clearTimeout: (id: unknown) => globalThis.clearTimeout(id as ReturnType<typeof setTimeout>),
    },
  }: {
    backend?: AccountBackend | null;
    guest?: GuestStore;
    now?: () => number;
    saveDelay?: number;
    timers?: Timers;
  } = {}) {
    this.backend = backend;
    this.guest = guest;
    this.now = now;
    this.saveDelay = saveDelay;
    this.timers = timers;
  }

  get cloudAvailable(): boolean {
    return Boolean(this.backend);
  }

  get signedIn(): boolean {
    return Boolean(this.user);
  }

  async init(): Promise<void> {
    if (this.started) return; // React may mount twice in development
    this.started = true;
    if (!this.backend) {
      this.ready = true;
      return;
    }
    try {
      await this.backend.init();
      this.backend.onAuth((u) => {
        void this.handleUser(u);
      });
    } catch (e) {
      this.error = e;
      this.backend = null; // keep working as a guest
      this.ready = true;
      this.emit({ type: 'error', error: e });
    }
  }

  async handleUser(u: AccountUser | null): Promise<void> {
    if (!u) {
      const wasSignedIn = Boolean(this.user);
      this.user = null;
      this.pending = null;
      this.ready = true;
      if (wasSignedIn) {
        const fresh = freshGuestProfile(this.lastProfile ?? this.guest.read());
        this.lastProfile = fresh;
        this.guest.write(fresh);
        this.emit({ type: 'auth', user: null, profile: fresh, deleted: this.gone });
      }
      this.gone = false;
      return;
    }

    let profile = this.guest.read();
    try {
      const remote = await this.backend!.load(u.uid);
      // The phone game keeps its own progress here. Left out, or this copy would overwrite newer stars
      const { mobile: _mobile, ...saved } = remote?.profile ?? {};
      const account = saved.lessonProgress ? normalizeProfile(saved) : null;
      profile = mergeProfiles(account, profile);
      const doc: AccountDoc = {
        name: u.name,
        photoURL: u.photoURL,
        profile: plain(profile),
        updatedAt: this.now(),
      };
      if (!remote) doc.createdAt = this.now();
      await this.backend!.save(u.uid, doc);
      this.user = u;
      this.guest.write(profile);
    } catch (e) {
      // Could not reach the account: stay a guest so nothing is lost
      this.error = e;
      this.ready = true;
      this.emit({ type: 'error', error: e });
      return;
    }
    this.lastProfile = profile;
    this.ready = true;
    this.emit({ type: 'auth', user: u, profile });
  }

  async signIn(): Promise<void> {
    if (!this.backend) throw new Error('Accounts are not enabled on this site yet.');
    await this.backend.signIn();
  }

  /** Signing out clears this device, so it throws instead when there is progress it could not save */
  async signOut(): Promise<void> {
    if (!this.backend || !this.user) return;
    if (!(await withTimeout(this.flush(), SIGN_OUT_TIMEOUT_MS))) throw new Error('Unsaved progress');
    await this.backend.signOut();
  }

  /** Deletes the account with everything saved in it. This device then starts again as a guest */
  async deleteAccount(): Promise<void> {
    if (!this.backend || !this.user) return;
    const { uid } = this.user;
    await this.backend.reauthenticate();
    this.deleting = true;
    try {
      // A save on its way could arrive after the deletion
      await withTimeout(this.saving, SIGN_OUT_TIMEOUT_MS);
      await this.backend.deleteAccount(uid);
    } finally {
      this.deleting = false;
    }
  }

  /** Called on every profile change: saves on this device and, when signed in, to the account a moment later */
  persist(profile: UserProfileState): void {
    this.lastProfile = profile;
    this.guest.write(profile);
    if (!this.user) return;
    this.pending = profile;
    if (this.deleting) return; // A save now would bring the document back
    if (this.saveTimer) this.timers.clearTimeout(this.saveTimer);
    this.saveTimer = this.timers.setTimeout(() => {
      void this.flush();
    }, this.saveDelay);
  }

  /** Sends what is left to save. Resolves to whether the account has everything */
  flush(): Promise<boolean> {
    if (this.saveTimer) {
      this.timers.clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    if (!this.pending || !this.user || !this.backend || this.deleting) return this.saving;
    const profile = this.pending;
    const uid = this.user.uid;
    this.pending = null;
    const saving: Promise<boolean> = this.backend
      .update(uid, { profile: plain(profile), updatedAt: this.now() })
      .then(
        () => true,
        async (e: unknown) => {
          if (isDeletedAccount(e) && this.user?.uid === uid && !this.deleting) {
            // Saving it again would undo the deletion, so this device lets go of the account too
            this.gone = true;
            await this.backend?.signOut();
            return true;
          }
          // Keep it for the next try, unless something newer took its place
          if (this.saving === saving && this.user?.uid === uid) this.pending ??= profile;
          this.error = e;
          this.emit({ type: 'error', error: e });
          return false;
        }
      );
    this.saving = saving;
    return saving;
  }

  onChange(fn: (ev: AccountEvent, acc: Account) => void): () => void {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter((f) => f !== fn);
    };
  }

  private emit(ev: AccountEvent): void {
    this.listeners.forEach((fn) => {
      try {
        fn(ev, this);
      } catch {
        // A broken listener must not break saving
      }
    });
  }
}
