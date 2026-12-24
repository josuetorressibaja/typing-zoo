import type { AccountBackend, AccountDoc, AccountUser } from '../firebase/backend';
import { mergeStages, MobileProgress, readStages } from './progress';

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
}

export class MobileSync {
  private user: AccountUser | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private started = false;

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
      // Signed out: the progress stays in the account, not on a device that may be shared
      if (owner) {
        this.store.set({ stages: {}, animal: 'turtle' });
        this.store.setOwner(null);
      }
      this.onState({ user: null, ready: true, failed: false });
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
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.flush(), this.delay);
  }

  async flush(): Promise<void> {
    if (!this.timer || !this.user) return;
    clearTimeout(this.timer);
    this.timer = null;
    const { stages, animal } = this.store.get();
    try {
      await this.backend.save(this.user.uid, { profile: { mobile: { stages, animal } }, updatedAt: Date.now() });
    } catch {
      // Still saved on this device, and merged into the account on the next visit
      this.onState({ user: this.user, ready: true, failed: true });
    }
  }

  signIn(): Promise<void> {
    return this.backend.signIn();
  }

  async signOut(): Promise<void> {
    await this.flush();
    await this.backend.signOut();
  }
}
