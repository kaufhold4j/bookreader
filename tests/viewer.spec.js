import { test, expect } from '@playwright/test';

test('loads a book by ID', async ({ page }) => {
  await page.goto('http://localhost:5173');

  const input = page.locator('input[placeholder="Enter Book ID (e.g., bsb00071107)"]');
  await input.fill('bsb00071107');

  const button = page.locator('button', { hasText: 'Load Book' });
  await button.click();

  // Wait for Mirador to initialize and load the manifest
  const miradorContainer = page.locator('#mirador-container');
  await expect(miradorContainer).toBeVisible();

  // Give it some time to fetch and render
  await page.waitForTimeout(5000);

  await page.screenshot({ path: 'docs/images/screenshot.png' });
});
