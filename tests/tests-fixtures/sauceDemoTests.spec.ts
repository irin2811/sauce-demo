import { test, expect } from '../fixtures/fixtures';

const PRODUCT = 'Sauce Labs Backpack';

test.describe('Sauce Demo Tests', () => {
  test('Login page', async ({ page }) => {
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
  });

  test('Adding item to the cart and verifying title and price', async ({ page, inventoryPage }) => {
    await inventoryPage.addToCartByTitle(PRODUCT);
    const priceInTheInventory = await inventoryPage.getPriceByTitle(PRODUCT);

    await inventoryPage.goToCart();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(1);

    const priceInTheCart = await inventoryPage.getPriceByTitle(PRODUCT);
    expect(priceInTheCart).toBe(priceInTheInventory);
  });

  test('Removing item from the cart and verifying absence', async ({ page, inventoryPage }) => {
    await inventoryPage.addToCartByTitle(PRODUCT);
    await inventoryPage.goToCart();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(1);

    await inventoryPage.removeFromCartByTitle(PRODUCT);
    const isAbsent = await inventoryPage.checkAbsenceByTitle(PRODUCT);
    expect(isAbsent).toBe(true);
  });

  test('Continuing shopping from the cart', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCartByTitle(PRODUCT);
    await inventoryPage.goToCart();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(1);

    await cartPage.checkout();

    await checkoutPage.fillInformation('Test', 'Test', '123');
    console.log('Filling checkout information');
    await checkoutPage.continue();

    await expect(page.getByTestId('inventory-item-name')).toHaveText(PRODUCT);
    console.log('Verifying checkout step two page');
    await expect(page.getByTestId('payment-info-label')).toHaveText('Payment Information:');
    console.log('Verifying payment information');
    await checkoutPage.finish();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  });
});
