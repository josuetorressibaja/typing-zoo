import { AnimalId } from '../types';

export interface SandboxSession {
  /** Free exploration is on: everything is open and nothing is saved */
  on: boolean;
  /** Companion and stage picked while exploring */
  pick: { animal?: AnimalId; nodeId?: string };
}

/**
 * Free exploration for this page load. It lives outside the game component because opening
 * the sprite editor unmounts the game, and it is never stored, so a reload turns it off.
 */
export const sandboxSession: SandboxSession = { on: false, pick: {} };
