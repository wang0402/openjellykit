import { expect, test } from '@playwright/test';

test('returning to the workspace and opening a tool stays free of repository prompts', async ({
  page,
}) => {
  await page.clock.install();
  for (const path of ['/', '/pdf/merge-pdf/', '/']) {
    await page.goto(path);
    await expect(page.locator('main h1')).toBeVisible();
    await page.clock.fastForward(6500);
    await expect(page.locator('[data-star-prompt],a[href*="github.com"]')).toHaveCount(0);
  }
});
