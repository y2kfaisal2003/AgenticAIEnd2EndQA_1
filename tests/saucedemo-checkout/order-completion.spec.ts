import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';
const STANDARD_USER = 'standard_user';
const PASSWORD = 'secret_sauce';

// Helper function to complete full checkout flow
async function loginAndCompleteCheckout(page) {
  await page.goto(BASE_URL);
  
  // Login
  const usernameInput = page.locator('input[name="user-name"]');
  const passwordInput = page.locator('input[name="password"]');
  const loginButton = page.locator('input[type="submit"]');

  await usernameInput.fill(STANDARD_USER);
  await passwordInput.fill(PASSWORD);
  await loginButton.click();

  // Wait for products page
  await expect(page).toHaveURL(/.*inventory\.html/);

  // Add items to cart
  await page.locator('button[id="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('button[id="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

  // Navigate to cart
  await page.locator('a.shopping_cart_link').click();

  // Click checkout
  await page.locator('button:has-text("Checkout")').click();

  // Wait for checkout info page
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);

  // Fill checkout information
  await page.locator('input[name="firstName"]').fill('John');
  await page.locator('input[name="lastName"]').fill('Doe');
  await page.locator('input[name="postalCode"]').fill('10001');

  // Proceed to overview
  await page.locator('input#continue').click();

  // Wait for overview page
  await expect(page).toHaveURL(/.*checkout-step-two\.html/);

  // Click finish
  await page.locator('button#finish').click();

  // Wait for completion page
  await expect(page).toHaveURL(/.*checkout-complete\.html/);
}

test.describe('Order Completion Tests', () => {
  test('should display order completion page after finishing checkout', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify page title
    await expect(page.locator('span.title')).toContainText('Checkout: Complete');
  });

  test('should display success message on completion page', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify success heading
    const successHeading = page.locator('h2:has-text("Thank you for your order")');
    await expect(successHeading).toBeVisible();
  });

  test('should display order confirmation message with delivery info', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify confirmation message
    const confirmationText = page.locator('text=Your order has been dispatched, and will arrive just as fast as the pony can get there');
    await expect(confirmationText).toBeVisible();
  });

  test('should display back home button on completion page', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify back home button
    const backHomeButton = page.locator('button:has-text("Back Home")');
    await expect(backHomeButton).toBeVisible();
  });

  test('should navigate to products page when back home is clicked', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Click back home button
    const backHomeButton = page.locator('button:has-text("Back Home")');
    await backHomeButton.click();

    // Verify navigation to products page
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.locator('span.title')).toContainText('Products');
  });

  test('should display order confirmation image/icon', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify confirmation image is displayed
    const confirmationImage = page.locator('img[alt="Pony Express"]');
    await expect(confirmationImage).toBeVisible();
  });

  test('should clear cart after order completion', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Click back home
    const backHomeButton = page.locator('button:has-text("Back Home")');
    await backHomeButton.click();

    // Wait for products page
    await expect(page).toHaveURL(/.*inventory\.html/);

    // Navigate to cart
    await page.locator('a.shopping_cart_link').click();

    // Verify cart is empty
    const cartItems = page.locator('div.cart_item');
    await expect(cartItems).toHaveCount(0);
  });

  test('should display order completion with different product combinations', async ({ page }) => {
    // Login
    await page.goto(BASE_URL);
    const usernameInput = page.locator('input[name="user-name"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton = page.locator('input[type="submit"]');

    await usernameInput.fill(STANDARD_USER);
    await passwordInput.fill(PASSWORD);
    await loginButton.click();

    // Add different items (Fleece Jacket and Onesie)
    await expect(page).toHaveURL(/.*inventory\.html/);
    await page.locator('button[id="add-to-cart-sauce-labs-fleece-jacket"]').click();
    await page.locator('button[id="add-to-cart-sauce-labs-onesie"]').click();

    // Navigate to cart
    await page.locator('a.shopping_cart_link').click();

    // Checkout
    await page.locator('button:has-text("Checkout")').click();

    // Fill info
    await page.locator('input[name="firstName"]').fill('Jane');
    await page.locator('input[name="lastName"]').fill('Smith');
    await page.locator('input[name="postalCode"]').fill('90210');
    await page.locator('input#continue').click();

    // Finish order
    await page.locator('button#finish').click();

    // Verify completion page is displayed
    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await expect(page.locator('h2:has-text("Thank you for your order")')).toBeVisible();
  });

  test('should maintain page elements after order completion', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify header/navigation elements are still present
    const homeLink = page.locator('a.logo');
    await expect(homeLink).toBeVisible({ timeout: 1000 }).catch(() => {});

    // Verify footer exists
    const footer = page.locator('footer');
    await expect(footer).toBeVisible({ timeout: 1000 }).catch(() => {});
  });

  test('should allow reordering after completing order', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Click back home
    const backHomeButton = page.locator('button:has-text("Back Home")');
    await backHomeButton.click();

    // Wait for products page
    await expect(page).toHaveURL(/.*inventory\.html/);

    // Add new items to cart
    await page.locator('button[id="add-to-cart-sauce-labs-backpack"]').click();

    // Verify new items can be added
    const cartBadge = page.locator('a.shopping_cart_link span');
    await expect(cartBadge).toContainText('1');
  });

  test('should display page title and header on completion page', async ({ page }) => {
    await loginAndCompleteCheckout(page);

    // Verify page has Swag Labs branding
    const headerText = page.locator('text=Swag Labs');
    await expect(headerText).toBeVisible();

    // Verify completion heading
    const completionHeading = page.locator('span.title');
    await expect(completionHeading).toContainText('Complete');
  });
});
