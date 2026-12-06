import { BasePage } from './BasePage';
import { CartPageLocator } from './CartPageLocators';
import { ProductItemComponent } from './ProductItemComponent';

export class CartPage extends BasePage {
  readonly locators: CartPageLocator = new CartPageLocator(this.page);
  readonly inventory = new ProductItemComponent(this.page);

  async goToCartPage() {
    await this.locators.cartLocator.click();
  }

  async removeFromCartByTitle(title: string) {
    const product = await this.inventory.getProductByTitle(title);
    await this.locators.getRemoveLocatorByProduct(product).click();
  }

  async getPriceByTitle(title: string) {
    const product = await this.inventory.getProductByTitle(title);
    return this.locators.getPriceLocatorByProduct(product).textContent();
  }

  async checkout() {
    await this.locators.checkoutButtonLocator.click();
  }

  async continueShopping() {
    await this.locators.continueShoppingButtonLocator.click();
  }
}
