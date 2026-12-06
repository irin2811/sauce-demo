import { Locator } from '@playwright/test';
import { BaseLocator } from './BaseLocator';

export class CheckoutPageLocator extends BaseLocator {
  readonly firstNameLocator: Locator = this.page.getByTestId('firstName');
  readonly lastNameLocator: Locator = this.page.getByTestId('lastName');
  readonly postalCodeLocator: Locator = this.page.getByTestId('postalCode');
  readonly continueButtonLocator: Locator = this.page.getByTestId('continue');
  readonly finishButtonLocator: Locator = this.page.getByTestId('finish');
}