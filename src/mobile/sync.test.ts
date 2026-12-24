import { describe, expect, it } from 'vitest';
import type { AccountBackend, AccountDoc, AccountUser } from '../firebase/backend';
import { Account } from '../utils/account';
import { createDefaultProfile } from '../utils/gamification';
import { MobileProgress } from './progress';
import { MobileSync, SyncState } from './sync';

const ana: AccountUser = { uid: 'ana', name: 'Ana', photoURL: null };
const leo: AccountUser = { uid: 'leo', name: 'Leo', photoURL: null };
const rec = (stars: number) => ({ stars, bestWpm: stars * 10, bestAccuracy: 90 });

/** Merges nested maps, like Firestore does with { merge: true } */
function deepMerge(old: unknown, next: unknown): unknown {
  const isMap = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
  if (!isMap(old) || !isMap(next) || Object.keys(next).length === 0) return next;
  const out = { ...old };
  Object.entries(next).forEach(([k, v]) => (out[k] = deepMerge(old[k], v)));
  return out;
}

function setup(progress: MobileProgress, docs: Record<string, AccountDoc> = {}, owner: string | null = null) {
  const box = { progress, owner, docs, state: null as SyncState | null, offline: false, signedOut: false };
  const backend: AccountBackend = {
    init: async () => undefined,
    onAuth: () => undefined,
    signIn: async () => undefined,
    signOut: async () => {
      box.signedOut = true;
      await sync.handleUser(null);
    },
    load: async (uid) => {
      if (box.offline) throw new Error('offline');
      return docs[uid] ?? null;
    },
    save: async (uid, data) => {
      if (box.offline) throw new Error('offline');
      docs[uid] = deepMerge(docs[uid] ?? {}, data) as AccountDoc;
    },
    update: async (uid, data) => {
      if (!box.offline && !docs[uid]) throw Object.assign(new Error('missing'), { code: 'not-found' });
      await backend.save(uid, data);
    },
    reauthenticate: async () => undefined,
    deleteAccount: async (uid) => {
      if (box.offline) throw new Error('offline');
      delete docs[uid];
    },
  };
  const sync = new MobileSync(
    backend,
    {
      get: () => box.progress,
      set: (p) => (box.progress = p),
      getOwner: () => box.owner,
      setOwner: (uid) => (box.owner = uid),
    },
    (s) => (box.state = s),
    0
  );
  return { box, backend, sync };
}

describe('MobileSync', () => {
  it("joins a guest's stars with the account and keeps the best of both", async () => {
    const { box, sync } = setup(
      { stages: { a: rec(3), b: rec(1) }, animal: 'turtle' },
      { ana: { profile: { mobile: { stages: { b: rec(2), c: rec(1) }, animal: 'toucan' } } } }
    );
    await sync.handleUser(ana);
    expect(box.progress).toEqual({ stages: { a: rec(3), b: rec(2), c: rec(1) }, animal: 'toucan' });
    expect(box.docs.ana.profile?.mobile).toEqual(box.progress);
    expect(box).toMatchObject({ owner: 'ana', state: { user: ana, ready: true, failed: false } });
  });

  it('saves later changes, and clears the device after signing out', async () => {
    const { box, sync } = setup({ stages: {}, animal: 'turtle' });
    await sync.handleUser(ana);
    box.progress = { stages: { a: rec(2) }, animal: 'turtle' };
    sync.changed();
    await sync.signOut();
    await sync.handleUser(null);
    expect(box.docs.ana.profile?.mobile?.stages).toEqual({ a: rec(2) });
    expect(box.progress.stages).toEqual({});
    expect(box.owner).toBeNull();
  });

  it('does not bring back an account deleted on another device', async () => {
    const { box, sync } = setup({ stages: { a: rec(1) }, animal: 'turtle' });
    await sync.handleUser(ana);
    delete box.docs.ana;
    sync.changed();
    await sync.flush();
    expect(box.docs).toEqual({});
    expect(box.progress.stages).toEqual({});
    expect(box).toMatchObject({ owner: null, state: { user: null, failed: false, deleted: true } });
  });

  it('does not sign out while there is progress it could not save', async () => {
    const { box, sync } = setup({ stages: {}, animal: 'turtle' });
    await sync.handleUser(ana);
    box.offline = true;
    box.progress = { stages: { a: rec(2) }, animal: 'turtle' };
    sync.changed();
    await sync.flush();
    expect(box.state).toMatchObject({ user: ana, failed: true });
    await expect(sync.signOut()).rejects.toThrow();
    expect(box.signedOut).toBe(false);

    box.offline = false;
    await sync.signOut();
    expect(box.signedOut).toBe(true);
    expect(box.state).toMatchObject({ failed: false });
    expect(box.docs.ana.profile?.mobile?.stages).toEqual({ a: rec(2) });
  });

  it('deletes the account and clears the phone, without saving it back', async () => {
    const { box, backend, sync } = setup({ stages: { a: rec(2) }, animal: 'turtle' });
    await sync.handleUser(ana);
    box.offline = true;
    await expect(sync.deleteAccount()).rejects.toThrow();
    expect(box.progress.stages).toEqual({ a: rec(2) });

    box.offline = false;
    const remove = backend.deleteAccount;
    backend.deleteAccount = async (uid) => {
      sync.changed(); // a change while it is being deleted
      await sync.flush();
      await remove(uid);
    };
    await sync.deleteAccount();
    await sync.handleUser(null);
    await sync.flush();
    expect(box.docs).toEqual({});
    expect(box.progress.stages).toEqual({});
    expect(box.owner).toBeNull();
  });

  it("does not give one account's stars to another, and leaves guests alone", async () => {
    const { box, sync } = setup({ stages: { a: rec(3) }, animal: 'turtle' }, {}, 'ana');
    await sync.handleUser(leo);
    expect(box.progress.stages).toEqual({});
    const guest = setup({ stages: { a: rec(3) }, animal: 'turtle' });
    await guest.sync.handleUser(null);
    expect(guest.box.progress.stages).toEqual({ a: rec(3) });
  });

  it('keeps the progress on the device when the account is out of reach', async () => {
    const { box, sync } = setup({ stages: { a: rec(3) }, animal: 'turtle' }, {}, 'ana');
    box.offline = true;
    await sync.handleUser(ana);
    expect(box.progress.stages).toEqual({ a: rec(3) });
    expect(box.state).toMatchObject({ user: null, failed: true });
  });

  it('shares the account with the computer game without touching its progress', async () => {
    const { box, backend, sync } = setup({ stages: { a: rec(3) }, animal: 'turtle' });
    await sync.handleUser(ana);

    let guest = { ...createDefaultProfile(), xp: 40 };
    const computer = new Account({ backend, guest: { read: () => guest, write: (p) => (guest = p) } });
    await computer.handleUser(ana);
    expect(guest.xp).toBe(40);
    expect('mobile' in guest).toBe(false);

    // The phone moves on, and then the computer saves again
    box.progress = { stages: { a: rec(3), b: rec(1) }, animal: 'turtle' };
    sync.changed();
    await sync.flush();
    computer.persist({ ...guest, xp: 90 });
    await computer.flush();
    expect(box.docs.ana.profile?.mobile?.stages).toEqual({ a: rec(3), b: rec(1) });
    expect(box.docs.ana.profile?.xp).toBe(90);
  });
});
