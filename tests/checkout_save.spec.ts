import { test, expect } from './fixtures/fixtures';

import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { InventoryPage, CheckoutStepOnePage, CheckoutStepTwoPage } from './classes';
import { user, products } from './tests-fixtures/swag-labs.data';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutStepOnePage: CheckoutStepOnePage;
let checkoutStepTwoPage: CheckoutStepTwoPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
  checkoutStepOnePage = new CheckoutStepOnePage(page);
  checkoutStepTwoPage = new CheckoutStepTwoPage(page);

  await page.goto('');
  await loginPage.loginUser(user.loginData);
});

test('checkout with one product', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
  await inventoryPage.addToCartByTitle(products[0].name);

  await cartPage.goToCartPage();
  await cartPage.checkout();

  await checkoutStepOnePage.fillCheckoutInformation(user.firstName, user.lastName, user.zipCode);
  await checkoutStepOnePage.continue();
  await checkoutStepTwoPage.finish();

  await expect(page.getByTestId('complete-header')).toBeVisible();
});
