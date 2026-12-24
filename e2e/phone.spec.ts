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

test('phones that open the computer page land on their version, which can be installed', async ({ page }) => {
  await page.goto('/privacy/');
  await page.goto('/').catch(() => undefined); // the redirect interrupts the first load
  await expect(page).toHaveURL(/\/mobile\/$/);
  await expect(page.locator('.m-title')).toBeVisible();
  await expect(page.locator('.m-title a[href="/"]')).toHaveCount(0);

  // What Chrome checks before offering to install it
  const cdp = await page.context().newCDPSession(page);
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
  expect(installabilityErrors.map((e) => e.errorId).filter((id) => id !== 'in-incognito')).toEqual([]);

  // Going back leaves the game instead of bouncing between the two pages
  await page.goBack();
  await expect(page).toHaveURL(/\/privacy\/$/);
});

test('search engines still read the computer page as a phone', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 412, height: 732 },
    hasTouch: true,
    isMobile: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X) Chrome/140.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1)',
  });
  const page = await context.newPage();
  await page.route((url) => url.hostname !== 'localhost', (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('#title-screen-root')).toBeVisible();
  await expect(page).toHaveURL(/:\d+\/$/);
  await context.close();
});

test('the privacy page is readable on a phone', async ({ page }) => {
  await page.goto('/privacy/');
  await expect(page.getByRole('heading', { name: 'Privacidad en Typing Zoo' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Privacy at Typing Zoo' })).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
