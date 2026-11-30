
import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { ProductPage } from '../page-objects/product-page';
import { CartPage } from '../page-objects/cart-page';

test('shopper updates Pliers quantity and sees the recalculated total', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // Search for Pliers
  await homePage.goto();
  await homePage.searchFor('Pliers');

  const selectedProduct = page.getByRole('link', { name: /Pliers/ }).filter({
    has: page.getByRole('heading', { name: 'Pliers', exact: true })
  });

  await expect(selectedProduct).toBeVisible();
  await selectedProduct.click();

  // Add Pliers to cart
  await productPage.addToCart();

  await expect(
    page.getByText('Product added to shopping cart')
  ).toBeVisible();

  // Open cart after adding the product
  await cartPage.open();

  // Verify initial cart contents
  await expect(cartPage.cartProductName).toBeVisible();
  await expect(cartPage.cartQuantity).toHaveValue('1');

  // Update quantity to 2
  await cartPage.cartQuantity.fill('2');
  await cartPage.cartQuantity.press('Tab');

  // Verify updated quantity and prices
  await expect(cartPage.cartQuantity).toHaveValue('2');
  await expect(page.locator('[data-test="line-price"]')).toHaveText('$24.02');
  await expect(page.locator('[data-test="cart-total"]')).toHaveText('$24.02');
});


