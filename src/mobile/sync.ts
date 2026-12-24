import type { AccountBackend, AccountDoc, AccountUser } from '../firebase/backend';
import { isDeletedAccount } from '../firebase/updateExisting';
import { withTimeout } from '../utils/withTimeout';
import { mergeStages, MobileProgress, readStages } from './progress';

/** How long signing out waits for the last save */
const SIGN_OUT_TIMEOUT_MS = 10000;

/**
 * Keeps the phone progress in the player's account, the same one as the computer game.
 * It lives in its own field (profile.mobile), so neither version touches the other's progress.
 */
export interface SyncStore {
  get(): MobileProgress;
  set(progress: MobileProgress): void;
  /** Account the progress on this device belongs to, or null for a guest */
  getOwner(): string | null;
  setOwner(uid: string | null): void;
}

export interface SyncState {
  user: AccountUser | null;
  ready: boolean;
  failed: boolean;
  /** Signed out because the account no longer exists */
  deleted?: boolean;
}

export class MobileSync {
  private user: AccountUser | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private started = false;
  private deleting = false;
  /** The account no longer exists: it was deleted, probably on another device */
  private gone = false;
  /** There is progress the account does not have yet */
  private unsaved = false;
  private saving: Promise<boolean> = Promise.resolve(true);

  constructor(
    private backend: AccountBackend,
    private store: SyncStore,
    private onState: (state: SyncState) => void,
    private delay = 1500
  ) {}

  async start(): Promise<void> {
    if (this.started) return; // React may mount twice in development
    this.started = true;
    try {
      await this.backend.init();
      this.backend.onAuth((user) => void this.handleUser(user));
    } catch {
      this.onState({ user: null, ready: false, failed: true });
    }
  }

  async handleUser(user: AccountUser | null): Promise<void> {
    const owner = this.store.getOwner();
    if (!user) {
      this.user = null;
      this.unsaved = false;
      // Signed out: the progress stays in the account, not on a device that may be shared
      if (owner) {
        this.store.set({ stages: {}, animal: 'turtle' });
        this.store.setOwner(null);
      }
      this.onState({ user: null, ready: true, failed: false, deleted: this.gone });
      this.gone = false;
      return;
    }
    try {
      const remote = await this.backend.load(user.uid);
      const cloud = remote?.profile?.mobile;
      const cloudStages = readStages(cloud?.stages);
      // Another account's progress must not leak into this one. A guest's does join it
      const local = this.store.get();
      const mine = !owner || owner === user.uid;
      const progress: MobileProgress = {
        stages: mine ? mergeStages(cloudStages, local.stages) : cloudStages,
        animal: owner === user.uid ? local.animal : cloud?.animal ?? (mine ? local.animal : 'turtle'),
      };
      const doc: AccountDoc = {
        name: user.name,
        photoURL: user.photoURL,
        profile: { mobile: progress },
        updatedAt: Date.now(),
      };
      if (!remote) doc.createdAt = Date.now();
      await this.backend.save(user.uid, doc);
      // A stage may have been cleared while this was loading
      const now = this.store.get();
      this.store.setOwner(user.uid);
      this.user = user;
      this.store.set(mine ? { ...progress, stages: mergeStages(progress.stages, now.stages) } : progress);
      this.onState({ user, ready: true, failed: false });
    } catch {
      // The account is out of reach: keep playing on this device and try again next time
      this.onState({ user: null, ready: true, failed: true });
    }
  }

  /** Called on every change of the progress */
  changed(): void {
    if (!this.user) return;
    this.unsaved = true;
    if (this.deleting) return; // A save now would bring the document back
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.flush(), this.delay);
  }

  /** Sends what is left to save. Resolves to whether the account has everything */
  flush(): Promise<boolean> {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    const user = this.user;
    if (!this.unsaved || !user || this.deleting) return this.saving;
    this.unsaved = false;
    const { stages, animal } = this.store.get();
    const report = (failed: boolean) => {
      if (this.saving === saving && this.user === user) {
        if (failed) this.unsaved = true;
        this.onState({ user, ready: true, failed });
      }
      return !failed;
    };
    const saving: Promise<boolean> = this.backend
      .update(user.uid, { profile: { mobile: { stages, animal } }, updatedAt: Date.now() })
      .then(
        () => report(false),
        async (e: unknown) => {
          if (isDeletedAccount(e) && this.user === user && !this.deleting) {
            // Saving it again would undo the deletion, so this phone lets go of the account too
            this.gone = true;
            await this.backend.signOut();
            return true;
          }
          // The progress is still on this device and goes with the next save
          return report(true);
        }
      );
    this.saving = saving;
    return saving;
  }

  signIn(): Promise<void> {
    return this.backend.signIn();
  }

  /** Signing out clears this device, so it throws instead when there is progress it could not save */
  async signOut(): Promise<void> {
    if (!(await withTimeout(this.flush(), SIGN_OUT_TIMEOUT_MS))) throw new Error('Unsaved progress');
    await this.backend.signOut();
  }

  /** Deletes the account with everything saved in it, the computer progress too */
  async deleteAccount(): Promise<void> {
    if (!this.user) return;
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
}
