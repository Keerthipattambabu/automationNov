
import { test, expect } from '@playwright/test';

test('Launch browser and open application', async ({ page }) => {

    await page.goto('https://www.google.com');

    console.log('Page title:', await page.title());

    await expect(page).toHaveTitle('Google');

    await page.pause();

});
