import { expect, test } from './game';

test.use({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true });

test('the phone game opens and a stage can be cleared', async ({ page }) => {
  await page.goto('/mobile/');
  await page.getByRole('button', { name: 'Jugar' }).tap();
  await page.locator('.m-stage-btn:enabled').first().tap();
  await page.getByRole('button', { name: '¡A escribir!' }).tap();
  await expect(page.locator('.m-field')).toBeFocused();

  // "Texto para escribir: ..." is what screen readers get
  const text = (await page.locator('.m-text .sr-only').innerText()).replace(/^[^:]*:\s*/, '').trim();
  await page.keyboard.type(text, { delay: 15 });
  await expect(page.locator('.m-result')).toContainText('¡Nivel superado!');

  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).tap();
  await expect(page.locator('.m-stage-stars').first()).toBeVisible();
  await expect(page.locator('.m-stage-btn:enabled')).toHaveCount(2);
});

test('the computer page points phones to their version', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[href="/mobile/"]').first().tap();
  await expect(page).toHaveURL(/\/mobile\/$/);
  await expect(page.locator('.m-title')).toBeVisible();
});

test('the privacy page is readable on a phone', async ({ page }) => {
  await page.goto('/privacy/');
  await expect(page.getByRole('heading', { name: 'Privacidad en Typing Zoo' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Privacy at Typing Zoo' })).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
