import { test, expect } from '@playwright/test';

test('home renders and shows beta notice', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Protótipo educativo')).toBeVisible();
});

