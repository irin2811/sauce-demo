import { test, expect } from '../fixtures/fixtures';
import { user, users, products } from './swag-labs.data';

const loginAs = [
  { title: 'standard user', credentials: users.standard },
  { title: 'performance glitch user', credentials: users.performance },
];

for (const { title, credentials } of loginAs) {
  test.describe(`checkout as ${title}`, () => {
    test.use({ userToLogin: credentials });

    test('checkout with one product', async ({
      inventoryPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await inventoryPage.addToCartByTitle(products[0].name);

      await cartPage.goToCartPage();
      await cartPage.checkout();

      await checkoutPage.fillInformation(user.firstName, user.lastName, user.zipCode);
      await checkoutPage.continue();
      await checkoutPage.finish();

      await expect(page.getByTestId('complete-header')).toBeVisible();
    });
  });
}
