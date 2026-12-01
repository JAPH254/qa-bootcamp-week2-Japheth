import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

test('save button displays confirmation message', async ({ page }) => {
  const filePath = path.join(__dirname, 'index.html');
  const fileUrl = pathToFileURL(filePath).href;

  await page.goto(fileUrl);

  await page.locator('#save').click();

  // Wait for the expected message instead of guessing how long it takes.
  await expect(page.locator('#status')).toHaveText('Saved');
});