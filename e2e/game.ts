import { expect, test as base, type Page } from '@playwright/test';

/** Every test starts as a new guest, away from the real accounts, and fails if the page throws */
export const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.route(
      (url) => !['localhost', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname),
      (route) => route.abort()
    );
    await use(page);
    expect(errors, 'errors thrown by the page').toEqual([]);
  },
});

export { expect };

/** Opens the computer game on the map, with these stages cleared */
export async function openMap(page: Page, cleared: string[] = [], current = 'hr-1-fj') {
  const lessonProgress = Object.fromEntries(
    cleared.map((lessonId) => [
      lessonId,
      { lessonId, cleared: true, stars: 1, bestWpm: 20, bestAccuracy: 95, bestTimeSec: 60, completions: 1 },
    ])
  );
  await page.addInitScript(
    (profile) => localStorage.setItem('typingzoo_profile_v1', JSON.stringify(profile)),
    { completedOnboarding: true, currentNodeId: current, lessonProgress }
  );
  await page.goto('/');
  await page.getByRole('button', { name: /jugar|continuar/i }).click();
  await expect(page.locator('.overworld-svg')).toBeVisible();
}

/** From the map, opens the current stage and passes its explanation with Enter */
export async function startStage(page: Page) {
  await page.locator('.stage-inspector-card .btn-primary-play').click();
  await expect(page.locator('.lesson-intro-card')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('#hidden-typing-input')).toBeFocused();
}

/** The text of the stage, as the player reads it */
export async function stageText(page: Page): Promise<string> {
  return (await page.locator('.t-char').allTextContents()).join('');
}

export const typedRight = (page: Page) => page.locator('.char-correct').count();
export const typedWrong = (page: Page) => page.locator('.char-wrong').count();
