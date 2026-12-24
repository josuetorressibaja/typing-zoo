import { deleteApp, initializeApp } from 'firebase/app';
import * as F from 'firebase/firestore/lite';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { isDeletedAccount, updateExisting } from './updateExisting';

const DATA = {
  updatedAt: 5,
  profile: {
    xp: 10,
    history: [{ wpm: 20 }],
    unlockedAchievements: [],
    lessonProgress: {},
    keyMetrics: { ';': { errors: 1 }, '.': { errors: 2 }, ' ': { errors: 0 }, ñ: { errors: 3 }, '`': { errors: 1 }, '\\': { errors: 1 } },
    mobile: { stages: { '1-1': { stars: 3 } } },
  },
};

/** The real Firestore SDK, with the network replaced: returns what it would send */
async function send(run: (ref: F.DocumentReference) => Promise<void>, status = 200) {
  const fetchMock = vi.fn(async (_url: string, _init: { body: string }) =>
    status === 200
      ? new Response(JSON.stringify({ writeResults: [{}], commitTime: '2026-01-01T00:00:00Z' }))
      : new Response(JSON.stringify({ error: { status: 'NOT_FOUND', message: 'No document to update' } }), { status })
  );
  vi.stubGlobal('fetch', fetchMock);
  const app = initializeApp({ projectId: 'test', apiKey: 'x', appId: 'x' }, `t${Math.random()}`);
  try {
    await run(F.doc(F.getFirestore(app), 'users', 'ana'));
    return fetchMock.mock.calls.map(([, init]) => JSON.parse(init.body).writes[0]);
  } finally {
    await deleteApp(app);
  }
}

afterEach(() => vi.unstubAllGlobals());

describe('updateExisting', () => {
  it('sends the same as a merge, in one request, but only for a document that exists', async () => {
    const [merge] = await send((ref) => F.setDoc(ref, DATA, { merge: true }));
    const updates = await send((ref) => updateExisting(F, ref, DATA));
    expect(updates).toHaveLength(1);
    const [update] = updates;
    expect(update.update).toEqual(merge.update);
    expect([...update.updateMask.fieldPaths].sort()).toEqual([...merge.updateMask.fieldPaths].sort());
    expect(update.currentDocument).toEqual({ exists: true });
    expect(merge.currentDocument).toBeUndefined();
  });

  it('tells a deleted account from other failures', async () => {
    const error = await send((ref) => updateExisting(F, ref, DATA), 404).catch((e: unknown) => e);
    expect(isDeletedAccount(error)).toBe(true);
    expect(isDeletedAccount(new Error('offline'))).toBe(false);
    expect(isDeletedAccount({ code: 'permission-denied' })).toBe(false);
  });
});
