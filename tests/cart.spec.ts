
import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { ProductPage } from '../page-objects/product-page';
import { CartPage } from '../page-objects/cart-page';

test('shopper adds Pliers to the cart and sees the correct quantity', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.searchFor('Pliers');

  const selectedProduct = page.getByRole('link', { name: /Pliers/ }).filter({
  has: page.getByRole('heading', { name: 'Pliers', exact: true })
});

  await expect(selectedProduct).toBeVisible();
  await selectedProduct.click();

  await productPage.addToCart();

  await expect(
    page.getByText('Product added to shopping cart')
  ).toBeVisible();

  await cartPage.open();

  await expect(cartPage.cartProductName).toBeVisible();
  await expect(cartPage.cartQuantity).toHaveValue('1');
});
