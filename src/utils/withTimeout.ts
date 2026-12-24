/** Gives up on a save that never answers, as can happen on a bad connection */
export function withTimeout(saved: Promise<boolean>, ms: number): Promise<boolean> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), ms);
    void saved.then((ok) => {
      clearTimeout(timer);
      resolve(ok);
    });
  });
}
