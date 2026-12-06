import { test, expect } from '@playwright/test';import { user, products } from './swag-labs.data';
import { CheckoutStepOnePage, CheckoutStepTwoPage, InventoryPage } from './classes';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutStepOnePage: CheckoutStepOnePage;
let checkoutStepTwoPage: CheckoutStepTwoPage;

test.beforeEach(async ({ page }) => {
  await page.goto('');

  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
  checkoutStepOnePage = new CheckoutStepOnePage(page);
  checkoutStepTwoPage = new CheckoutStepTwoPage(page);
});

test('login test', async ({ page }) => {
  await loginPage.loginUser(user.loginData);
  await expect(page.getByTestId('inventory-list')).toBeVisible();
});

test('add to cart and checkout test', async ({ page }) => {
  await loginPage.loginUser(user.loginData);

  await expect(page.getByTestId('inventory-list')).toBeVisible();
  await inventoryPage.addToCartByTitle(products[0].name);

  await cartPage.goToCartPage();
  await cartPage.checkout();

  await checkoutStepOnePage.fillCheckoutInformation(user.firstName, user.lastName, user.zipCode);
  await checkoutStepOnePage.continue();

  await checkoutStepTwoPage.finish();

  await expect(page.getByTestId('complete-header')).toBeVisible();
});
