import { BasePage } from './BasePage';
import { CheckoutPageLocator } from './CheckoutPageLocators';

export class CheckoutPage extends BasePage {
  readonly locators = new CheckoutPageLocator(this.page);

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.locators.firstNameLocator.fill(firstName);
    await this.locators.lastNameLocator.fill(lastName);
    await this.locators.postalCodeLocator.fill(postalCode);
  }

  async continue() {
    await this.locators.continueButtonLocator.click();
  }

  async finish() {
    await this.locators.finishButtonLocator.click();
  }
}