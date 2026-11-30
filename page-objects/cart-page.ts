
import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly cartLink: Locator;
  readonly cartProductName: Locator;
  readonly cartQuantity: Locator;

  constructor(page: Page) {
    this.cartLink = page.locator('[data-test="nav-cart"]');
    this.cartProductName = page.getByRole('cell', {
      name: 'Pliers',
      exact: true
    });
    this.cartQuantity = page.locator('[data-test="product-quantity"]');
  }

  async open() {
    await this.cartLink.click();
  }
}
