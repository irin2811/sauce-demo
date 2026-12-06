import { Locator } from '@playwright/test';
import { BaseLocator } from './BaseLocator';

export class InventoryPageLocator extends BaseLocator {
  readonly cartLocator: Locator = this.page.getByTestId('shopping-cart-link');

  getAddToCartLocatorByProduct = (product: Locator) => product.getByRole('button', { name: 'Add to cart' });

  getRemoveLocatorByProduct = (product: Locator) => product.getByRole('button', { name: 'Remove' });

  getPriceLocatorByProduct = (product: Locator) => product.getByTestId('inventory-item-price');
}
