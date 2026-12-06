import { test, expect } from './fixtures/fixtures';
import { user, products } from './swag-labs.data';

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
