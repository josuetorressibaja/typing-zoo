import { expect, openMap, stageText, startStage, test, typedRight, typedWrong } from './game';

const WORLD_1 = ['hr-1-fj', 'hr-2-dk', 'hr-fjdk', 'hr-3-sl'];

test('a new player goes from the title screen to the second stage without the mouse', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /jugar/i }).click();
  await expect(page.locator('.prologue-deck-card')).toBeVisible();
  await page.locator('.prologue-right-btns .btn-ghost-back').click();
  await expect(page.locator('.overworld-svg')).toBeVisible();

  await startStage(page);
  await page.keyboard.type(await stageText(page), { delay: 15 });
  await expect(page.locator('.result-banner-card.passed')).toBeVisible();
  await expect(page.locator('.result-stats-strip')).toContainText('100%');

  await page.keyboard.press('Enter');
  await expect(page.locator('.lesson-intro-card .stage-code-pill')).toHaveText('1-2');

  // The progress is still there after closing the page
  await page.reload();
  await expect(page.getByRole('button', { name: /continuar/i })).toBeVisible();
});

test('Tab restarts the stage and the letters keep counting', async ({ page }) => {
  await openMap(page);
  await startStage(page);
  const text = await stageText(page);
  await page.keyboard.type(text.slice(0, 6));
  expect(await typedRight(page)).toBe(6);

  await page.keyboard.press('Tab');
  await expect(page.locator('.char-correct')).toHaveCount(0);
  await expect(page.locator('#hidden-typing-input')).toBeFocused();
  await page.keyboard.type(text.slice(0, 8));
  expect([await typedRight(page), await typedWrong(page)]).toEqual([8, 0]);
});

test('letters count with Caps Lock on, with a warning', async ({ page }) => {
  await openMap(page);
  await startStage(page);
  const text = (await stageText(page)).slice(0, 5);
  // The browser driver cannot turn Caps Lock on, so this sends what the browser would
  await page.locator('#hidden-typing-input').evaluate((el, letters) => {
    const input = el as HTMLInputElement;
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    for (const key of letters) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, modifierCapsLock: true }));
      setValue.call(input, input.value + key);
      input.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
  }, text.toUpperCase());
  await expect(page.locator('.caps-lock-notice')).toBeVisible();
  expect([await typedRight(page), await typedWrong(page)]).toEqual([5, 0]);
});

test('the clock keeps running while a key is held down', async ({ page }) => {
  await openMap(page);
  await startStage(page);
  // Repeated inside the page: a real held key arrives every 33 ms, faster than the driver can send it
  const seen = await page.locator('#hidden-typing-input').evaluate(async (el) => {
    const input = el as HTMLInputElement;
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    const clock = document.querySelector('.metric-value.mono')!;
    const times = new Set<string | null>();
    const end = performance.now() + 2600;
    while (performance.now() < end) {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', bubbles: true, cancelable: true, repeat: true }));
      setValue.call(input, input.value + 'f');
      input.dispatchEvent(new InputEvent('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 33));
      times.add(clock.textContent);
    }
    return [...times];
  });
  expect(seen).toEqual(expect.arrayContaining(['00:01', '00:02']));
});

test('a stage fits the window without scrolling', async ({ page }) => {
  await openMap(page, WORLD_1, 'hr-fjdksl');
  await startStage(page);
  await page.evaluate(() => document.fonts.ready);
  const sizes = [
    [1366, 657],
    [1522, 690],
    [1219, 893],
    [1920, 950],
    [1920, 1000],
    [2560, 1290],
  ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight), {
        message: `pixels to scroll at ${width}x${height}`,
        timeout: 2000,
      })
      .toBeLessThanOrEqual(0);
  }
});

test('the computer page stays on computers, even in a narrow window', async ({ page }) => {
  for (const [width, height] of [[1366, 657], [600, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.locator('#title-screen-root')).toBeVisible();
    await expect(page).toHaveURL(/:\d+\/$/);
  }
});

test('the profile and the settings open their own dialog', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Perfil y cuenta' }).click();
  const dialog = page.locator('dialog[open]');
  await expect(dialog.locator('.account-panel')).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Privacidad' })).toHaveAttribute('href', '/privacy/#es');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});
