import type { DocumentReference } from 'firebase/firestore/lite';

type FirestoreSdk = Pick<typeof import('firebase/firestore/lite'), 'updateDoc' | 'FieldPath'>;

const isMap = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Every value with the path that leads to it. Lists and empty maps are values too */
export function leafPaths(data: object, path: string[] = []): Array<[string[], unknown]> {
  return Object.entries(data).flatMap(([key, value]): Array<[string[], unknown]> => {
    const here = [...path, key];
    return isMap(value) && Object.keys(value).length > 0 ? leafPaths(value, here) : [[here, value]];
  });
}

/**
 * Merges the data into a document like setDoc with { merge: true }, but only if the document exists.
 * It rejects with the code 'not-found' otherwise, where setDoc would create the document again.
 */
export function updateExisting(F: FirestoreSdk, ref: DocumentReference, data: object): Promise<void> {
  const [first, ...rest] = leafPaths(data).map(([path, value]) => [new F.FieldPath(...path), value] as const);
  return first ? F.updateDoc(ref, first[0], first[1], ...rest.flat()) : Promise.resolve();
}

/** The account was deleted, maybe on another device */
export const isDeletedAccount = (e: unknown): boolean =>
  (e as { code?: string } | null)?.code === 'not-found';
