import { test, expect } from '../fixtures/fixtures';
import { user, products } from './swag-labs.data';

// Login is performed by the auto `login` fixture, logout by the auto `logout` fixture.

test('login test', async ({ page }) => {
  await expect(page.getByTestId('inventory-list')).toBeVisible();
});

test('add to cart and checkout test', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
  await expect(page.getByTestId('inventory-list')).toBeVisible();
  await inventoryPage.addToCartByTitle(products[0].name);

  await cartPage.goToCartPage();
  await cartPage.checkout();

  await checkoutPage.fillInformation(user.firstName, user.lastName, user.zipCode);
  await checkoutPage.continue();
  await checkoutPage.finish();

  await expect(page.getByTestId('complete-header')).toBeVisible();
});
