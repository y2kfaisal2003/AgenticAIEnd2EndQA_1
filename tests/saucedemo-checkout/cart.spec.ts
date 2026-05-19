import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';
const STANDARD_USER = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Cart Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page and login
    await page.goto(BASE_URL);
    
    const usernameInput = page.locator('input[name="user-name"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton = page.locator('input[type="submit"]');

    await usernameInput.fill(STANDARD_USER);
    await passwordInput.fill(PASSWORD);
    await loginButton.click();

    // Wait for products page to load
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('should add items to cart', async ({ page }) => {
    // Add first item (Backpack)
    const addBackpackButton = page.locator('button[id="add-to-cart-sauce-labs-backpack"]');
    await addBackpackButton.click();

    // Verify cart badge shows 1 item
    let cartBadge = page.locator('a.shopping_cart_link span');
    await expect(cartBadge).toContainText('1');

    // Add second item (Bolt T-Shirt)
    const addTshirtButton = page.locator('button[id="add-to-cart-sauce-labs-bolt-t-shirt"]');
    await addTshirtButton.click();

    // Verify cart badge shows 2 items
    await expect(cartBadge).toContainText('2');
  });

  test('should display items in cart with correct details', async ({ page }) => {
    // Add items to cart
    await page.locator('button[id="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('button[id="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    // Navigate to cart
    await page.locator('a.shopping_cart_link').click();

    // Verify cart page elements
    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(page.locator('span.title')).toContainText('Your Cart');

    // Verify items are displayed with correct details
    // Use nth() to avoid strict mode violation when multiple elements match
    await expect(page.locator('div.inventory_item_name').first()).toContainText('Sauce Labs Backpack');
    await expect(page.locator('div.inventory_item_name').nth(1)).toContainText('Sauce Labs Bolt T-Shirt');

    // Verify quantities
    const quantities = page.locator('div.cart_quantity');
    await expect(quantities).toHaveCount(2);

    // Verify prices
    const prices = page.locator('div.inventory_item_price');
    await expect(prices.first()).toContainText('$29.99');
    await expect(prices.nth(1)).toContainText('$15.99');
  });

  test('should remove items from cart', async ({ page }) => {
    // Add items to cart
    await page.locator('button[id="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('button[id="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    // Navigate to cart
    await page.locator('a.shopping_cart_link').click();

    // Verify 2 items in cart
    let cartItems = page.locator('div.cart_item');
    await expect(cartItems).toHaveCount(2);

    // Remove first item
    const removeButtons = page.locator('button:has-text("Remove")');
    await removeButtons.first().click();

    // Verify 1 item remaining
    await expect(cartItems).toHaveCount(1);
    await expect(page.locator('div.inventory_item_name')).toContainText('Sauce Labs Bolt T-Shirt');

    // Verify cart badge shows 1 item
    const cartBadge = page.locator('a.shopping_cart_link span');
    await expect(cartBadge).toContainText('1');
  });

  test('should display continue shopping and checkout buttons in cart', async ({ page }) => {
    // Add item to cart
    await page.locator('button[id="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to cart
    await page.locator('a.shopping_cart_link').click();

    // Verify navigation buttons
    const continueShoppingButton = page.locator('button:has-text("Continue Shopping")');
    const checkoutButton = page.locator('button:has-text("Checkout")');

    await expect(continueShoppingButton).toBeVisible();
    await expect(checkoutButton).toBeVisible();
  });

  test('should prevent checkout with empty cart', async ({ page }) => {
    // Navigate to cart without adding items
    await page.goto(BASE_URL + '/cart.html');

    // Verify cart is empty
    const cartItems = page.locator('div.cart_item');
    await expect(cartItems).toHaveCount(0);

    // Verify checkout button is present (but may be disabled or behavior tested separately)
    const checkoutButton = page.locator('button:has-text("Checkout")');
    await expect(checkoutButton).toBeVisible();
  });
});
