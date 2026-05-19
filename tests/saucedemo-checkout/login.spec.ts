import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';
const STANDARD_USER = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page
    await page.goto(BASE_URL);
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Locate username and password fields
    const usernameInput = page.locator('input[name="user-name"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton = page.locator('input[type="submit"]');

    // Fill in credentials
    await usernameInput.fill(STANDARD_USER);
    await passwordInput.fill(PASSWORD);

    // Click login button
    await loginButton.click();

    // Verify successful login by checking products page
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.locator('span.title')).toContainText('Products');
  });

  test('should display login page with username and password fields', async ({ page }) => {
    // Verify login form elements are visible
    await expect(page.locator('input[name="user-name"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('input[type="submit"]')).toBeVisible();

    // Verify login credentials info is displayed
    await expect(page.locator('h4:has-text("Accepted usernames are:")')).toBeVisible();
    await expect(page.locator('h4:has-text("Password for all users:")')).toBeVisible();
  });

  test('should display error for invalid credentials', async ({ page }) => {
    const usernameInput = page.locator('input[name="user-name"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton = page.locator('input[type="submit"]');

    // Enter invalid credentials
    await usernameInput.fill('invalid_user');
    await passwordInput.fill('wrong_password');
    await loginButton.click();

    // Verify error message is displayed
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL(BASE_URL);
  });
});
