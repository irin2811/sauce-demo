import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { user } from '../tests-fixtures/swag-labs.data';

type MyFixtures = {
  userToLogin: { login: string; password: string };
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  login: void;
  logout: void;
};

const test = base.extend<MyFixtures>({
  userToLogin: [user.loginData, { option: true }],

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },

  login: [
    async ({ loginPage, userToLogin }, use) => {
      await loginPage.gotoLoginPage();
      await loginPage.loginUser(userToLogin);
      await use();
    },
    { auto: true }
  ],

  // Teardown-only: runs after the test (and after the test's other fixtures),
  // skipped when there is no active session (login failed, page closed, etc.)
  logout: [
    async ({ loginPage, login }, use) => {
      await use();

      if (await loginPage.isLoggedIn()) {
        await loginPage.logout();
      }
    },
    { auto: true }
  ],

  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);

    await use(inventoryPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);

    await use(checkoutPage);
  },
});

export { test, expect };