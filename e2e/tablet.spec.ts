import { expect, test } from './game';

test.use({ viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: true });

test('a tablet chooses between the two versions', async ({ page }) => {
  await page.goto('/');
  const notice = page.locator('.tablet-notice');
  await notice.getByRole('link').tap();
  await expect(page).toHaveURL(/\/mobile\/$/);

  // With a keyboard, there is a way back and the answer is remembered
  await page.locator('.m-title a[href="/"]').tap();
  await notice.getByRole('button').tap();
  await expect(notice).toHaveCount(0);
  await page.reload();
  await expect(page.locator('#title-screen-root')).toBeVisible();
  await expect(notice).toHaveCount(0);
});
