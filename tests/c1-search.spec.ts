
import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';

test('C1 - Search returns only products matching pliers', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await homePage.searchFor('pliers');

    await expect(homePage.productNames).toHaveCount(4);

    const productNames = await homePage.productNames.allInnerTexts();

    expect(productNames.length).toBeGreaterThan(0);

    for (const name of productNames) {
        expect(name.trim().toLowerCase()).toContain('pliers');
    }
});
