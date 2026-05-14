import { test, expect } from '@playwright/test';
import { ExamplePage } from '../../pages/example.page';

test('homepage has a heading', async ({ page }) => {
  const home = new ExamplePage(page);
  await home.goto();
  await expect(home.heading).toBeVisible();
});
