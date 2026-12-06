import { BasePage } from './BasePage';
import { InventoryPageLocator } from './InventoryPageLocators';
import { ProductItemComponent } from './ProductItemComponent';

export class InventoryPage extends BasePage {
  readonly locators: InventoryPageLocator = new InventoryPageLocator(this.page);
  readonly inventory = new ProductItemComponent(this.page);

  async goToCart() {
    await this.locators.cartLocator.click();
  }

  async addToCartByTitle(title: string) {
    const product = await this.inventory.getProductByTitle(title);
    await this.locators.getAddToCartLocatorByProduct(product).click();
  }

  async removeFromCartByTitle(title: string) {
    const product = await this.inventory.getProductByTitle(title);
    await this.locators.getRemoveLocatorByProduct(product).click();
  }

  async getPriceByTitle(title: string) {
    const product = await this.inventory.getProductByTitle(title);
    return this.locators.getPriceLocatorByProduct(product).textContent();
  }

  async checkAbsenceByTitle(title: string) {
    const product = await this.inventory.getProductByTitle(title);
    return (await product.count()) === 0;
  }
}
