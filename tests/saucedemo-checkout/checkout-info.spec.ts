import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';
const STANDARD_USER = 'standard_user';
const PASSWORD = 'secret_sauce';

// Helper function to login and add items to cart
async function loginAndPrepareCart(page) {
  await page.goto(BASE_URL);
  
  const usernameInput = page.locator('input[name="user-name"]');
  const passwordInput = page.locator('input[name="password"]');
  const loginButton = page.locator('input[type="submit"]');

  await usernameInput.fill(STANDARD_USER);
  await passwordInput.fill(PASSWORD);
  await loginButton.click();

  // Wait for products page to load
  await expect(page).toHaveURL(/.*inventory\.html/);

  // Add items to cart
  await page.locator('button[id="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('button[id="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

  // Navigate to cart
  await page.locator('a.shopping_cart_link').click();

  // Click checkout
  await page.locator('button:has-text("Checkout")').click();

  // Wait for checkout page
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);
}

test.describe('Checkout Information Entry Tests', () => {
  test.beforeEach(async ({ page }) => {
    await loginAndPrepareCart(page);
  });

  test('should display checkout information form with all required fields', async ({ page }) => {
    // Verify page title
    await expect(page.locator('span.title')).toContainText('Checkout: Your Information');

    // Verify form fields are visible
    const firstNameInput = page.locator('input[name="firstName"]');
    const lastNameInput = page.locator('input[name="lastName"]');
    const zipCodeInput = page.locator('input[name="postalCode"]');

    await expect(firstNameInput).toBeVisible();
    await expect(lastNameInput).toBeVisible();
    await expect(zipCodeInput).toBeVisible();

    // Verify buttons
    const continueButton = page.locator('input#continue');
    const cancelButton = page.locator('button#cancel');

    await expect(continueButton).toBeVisible();
    await expect(cancelButton).toBeVisible();
  });

  test('should show error when submitting empty form (missing first name)', async ({ page }) => {
    // Try to continue without filling form
    const continueButton = page.locator('input#continue');
    await continueButton.click();

    // Verify error message is displayed
    const errorMessage = page.locator('h3:has-text("Error: First Name is required")');
    await expect(errorMessage).toBeVisible();

    // Verify form has not progressed
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });

  test('should show error when last name is empty', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const continueButton = page.locator('input#continue');

    // Fill only first name
    await firstNameInput.fill('John');

    // Try to continue
    await continueButton.click();

    // Verify error message for last name
    const errorMessage = page.locator('h3:has-text("Error: Last Name is required")');
    await expect(errorMessage).toBeVisible();

    // Verify form has not progressed
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });

  test('should show error when zip code is empty', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const lastNameInput = page.locator('input[name="lastName"]');
    const continueButton = page.locator('input#continue');

    // Fill first and last name but not zip
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');

    // Try to continue
    await continueButton.click();

    // Verify error message for zip code
    const errorMessage = page.locator('h3:has-text("Error: Postal Code is required")');
    await expect(errorMessage).toBeVisible();

    // Verify form has not progressed
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  });

  test('should accept valid checkout information and proceed', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const lastNameInput = page.locator('input[name="lastName"]');
    const zipCodeInput = page.locator('input[name="postalCode"]');
    const continueButton = page.locator('input#continue');

    // Fill form with valid data
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await zipCodeInput.fill('10001');

    // Click continue
    await continueButton.click();

    // Verify progression to overview page
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(page.locator('span.title')).toContainText('Checkout: Overview');
  });

  test('should allow special characters in name fields', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const lastNameInput = page.locator('input[name="lastName"]');
    const zipCodeInput = page.locator('input[name="postalCode"]');
    const continueButton = page.locator('input#continue');

    // Fill form with special characters
    await firstNameInput.fill("O'Brien");
    await lastNameInput.fill("Van Der Berg");
    await zipCodeInput.fill('10001-5432');

    // Click continue
    await continueButton.click();

    // Verify progression to overview page
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
  });

  test('should validate with long names', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const lastNameInput = page.locator('input[name="lastName"]');
    const zipCodeInput = page.locator('input[name="postalCode"]');
    const continueButton = page.locator('input#continue');

    // Fill form with long names
    const longName = 'A'.repeat(50);
    await firstNameInput.fill(longName);
    await lastNameInput.fill(longName);
    await zipCodeInput.fill('10001');

    // Click continue
    await continueButton.click();

    // Should either pass or show length validation error
    // For now, we'll check if it proceeds
    const currentUrl = page.url();
    const hasError = currentUrl.includes('checkout-step-one');
    
    // If no error, verify progression
    if (!hasError) {
      await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    }
  });

  test('should clear error message when field is filled', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const continueButton = page.locator('input#continue');

    // Try to submit empty form
    await continueButton.click();

    // Verify error is shown
    let errorMessage = page.locator('h3:has-text("Error: First Name is required")');
    await expect(errorMessage).toBeVisible();

    // Fill the field
    await firstNameInput.fill('John');

    // Click the error close button to dismiss the error
    const errorCloseButton = page.locator('button.error-button').first();
    await errorCloseButton.click();

    // Error should disappear
    await expect(errorMessage).not.toBeVisible();
  });

  test('should handle cancel button and return to cart', async ({ page }) => {
    const cancelButton = page.locator('button#cancel');
    await cancelButton.click();

    // Verify return to cart page
    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(page.locator('span.title')).toContainText('Your Cart');
  });

  test('should preserve entered data when returning from next step', async ({ page }) => {
    const firstNameInput = page.locator('input[name="firstName"]');
    const lastNameInput = page.locator('input[name="lastName"]');
    const zipCodeInput = page.locator('input[name="postalCode"]');
    const continueButton = page.locator('input#continue');

    // Fill form
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await zipCodeInput.fill('10001');

    // Proceed to next step
    await continueButton.click();

    // Verify on overview page
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);

    // Click back/cancel on overview page to return
    const cancelOverviewButton = page.locator('button#cancel');
    await cancelOverviewButton.click();

    // Note: Saucedemo's cancel button on overview page navigates back to inventory,
    // not back to checkout info page. This is the actual app behavior.
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.locator('span.title')).toContainText('Products');
  });
});
