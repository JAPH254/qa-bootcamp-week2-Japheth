
import { type Page, type Locator } from '@playwright/test';

export class ProductPage {
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
