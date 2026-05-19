# SCRUM-101 Ecommerce Checkout Test Plan

## Application Overview


This test plan covers the complete e-commerce checkout workflow for Saucedemo application (https://www.saucedemo.com). The application allows users to browse products, add items to cart, and complete a purchase through a multi-step checkout process. The test plan validates the entire checkout flow from cart review through order completion, including validation of form fields, payment information display, and error handling scenarios.

**Application Under Test:**
- URL: https://www.saucedemo.com
- Test Account: standard_user / secret_sauce
- Scope: Login → Product Browsing → Cart Management → Checkout Process → Order Completion

**Key Components Tested:**
1. Cart Review Page - Item verification, quantities, pricing, navigation
2. Checkout Information Entry - Form validation, required fields, data entry
3. Order Overview - Summary display, payment/shipping info, calculations
4. Order Confirmation - Success message and navigation options
5. Error Handling - Invalid inputs, empty fields, special characters


## Test Scenarios

### 1. AC1: Cart Review Validation

**Seed:** `tests/seed.spec.ts`

#### 1.1. AC1.1 - Verify cart displays correct items with quantities

**File:** `tests/cart/ac1-cart-items-display.spec.ts`

**Steps:**
  1. Login to Saucedemo with valid credentials (standard_user / secret_sauce)
    - expect: User is logged in and on the inventory page
    - expect: Inventory page is displayed with all available products
  2. Add 'Sauce Labs Backpack' to cart by clicking 'Add to cart' button
    - expect: Item is added to cart
    - expect: Cart count badge displays '1'
    - expect: 'Add to cart' button changes to 'Remove'
  3. Add 'Sauce Labs Bike Light' to cart
    - expect: Item is added to cart
    - expect: Cart count badge displays '2'
    - expect: Both items are added successfully
  4. Click on the shopping cart icon to navigate to cart page
    - expect: Cart page (cart.html) loads successfully
    - expect: Page title shows 'Your Cart'
  5. Verify the cart displays the added items
    - expect: Backpack item is shown with quantity '1' and price '$29.99'
    - expect: Bike Light item is shown with quantity '1' and price '$9.99'
    - expect: Both items are listed in the order they were added
  6. Verify item details match product page information
    - expect: Item names match exactly (case-sensitive)
    - expect: Product descriptions are displayed for each item
    - expect: Prices are correctly displayed and match the inventory price

#### 1.2. AC1.2 - Verify cart displays correct total price calculation

**File:** `tests/cart/ac1-cart-total-price.spec.ts`

**Steps:**
  1. Login and add multiple items to cart (Backpack $29.99, Bike Light $9.99, Bolt T-Shirt $15.99)
    - expect: All three items are added to cart
    - expect: Cart count shows '3'
  2. Navigate to cart page
    - expect: Cart page loads with all 3 items visible
  3. Verify subtotal calculation (no tax included on cart page)
    - expect: Items are visible with individual prices
    - expect: Subtotal calculation: $29.99 + $9.99 + $15.99 = $55.97
  4. Proceed to checkout to verify totals on overview page
    - expect: Item total is calculated correctly on overview page
    - expect: Tax is calculated (10% or as per business rule)
    - expect: Grand total = Item total + Tax

#### 1.3. AC1.3 - Verify cart navigation options

**File:** `tests/cart/ac1-cart-navigation.spec.ts`

**Steps:**
  1. Add items to cart and navigate to cart page
    - expect: Cart page is displayed with items
  2. Verify 'Continue Shopping' button is present on cart page
    - expect: 'Continue Shopping' button is visible and clickable
  3. Click 'Continue Shopping' button
    - expect: User is redirected to inventory page (inventory.html)
    - expect: Previously added items remain in cart (count badge still shows '2')
  4. Navigate back to cart page via cart icon
    - expect: Cart page displays the same items previously added
  5. Verify 'Checkout' button is present and clickable on cart page
    - expect: 'Checkout' button is visible and prominently displayed
  6. Click 'Checkout' button
    - expect: User is redirected to checkout step one (checkout-step-one.html)
    - expect: Cart items are preserved for checkout

#### 1.4. AC1.4 - Verify cart item removal functionality

**File:** `tests/cart/ac1-cart-item-removal.spec.ts`

**Steps:**
  1. Add multiple items to cart (at least 3 items)
    - expect: All items are added to cart
    - expect: Cart count reflects all items
  2. Navigate to cart page
    - expect: Cart page displays all items
  3. Click 'Remove' button for the 'Sauce Labs Backpack' item
    - expect: Item is removed from cart
    - expect: Cart count decreases by 1
    - expect: Item is no longer displayed in cart
  4. Verify remaining items are still in cart
    - expect: Only the remaining items are displayed
    - expect: Remaining items show correct quantities and prices
  5. Remove all items from cart one by one
    - expect: Each item is removed successfully
    - expect: Cart becomes empty after removing the last item
    - expect: Cart count shows '0'
  6. Verify empty cart state
    - expect: Cart page displays empty state message or no items listed
    - expect: 'Checkout' button may be disabled or not visible

#### 1.5. AC1.5 - Verify cart persists across navigation

**File:** `tests/cart/ac1-cart-persistence.spec.ts`

**Steps:**
  1. Add items to cart (Backpack and Bike Light)
    - expect: Items are added to cart
    - expect: Cart count shows '2'
  2. Navigate away from cart by clicking 'Continue Shopping'
    - expect: User is on inventory page
    - expect: Cart icon still shows count '2'
  3. Click on a product link to view product details
    - expect: Product details page loads
    - expect: Cart count is still visible in header
    - expect: Cart count still shows '2'
  4. Navigate back to cart page
    - expect: Cart page displays the same items that were previously added
    - expect: No items are lost
    - expect: Quantities remain unchanged

### 2. AC2: Checkout Information Entry

**Seed:** `tests/seed.spec.ts`

#### 2.1. AC2.1 - Verify all form fields are present and accessible

**File:** `tests/checkout/ac2-form-fields-present.spec.ts`

**Steps:**
  1. Login and add items to cart, then click 'Checkout' from cart page
    - expect: Checkout Step One page loads (checkout-step-one.html)
    - expect: Page title shows 'Checkout: Your Information'
  2. Verify First Name field is present
    - expect: First Name textbox is visible
    - expect: Label 'First Name' is displayed
    - expect: Field is empty by default and ready for input
  3. Verify Last Name field is present
    - expect: Last Name textbox is visible
    - expect: Label 'Last Name' is displayed
    - expect: Field is empty by default
  4. Verify Zip/Postal Code field is present
    - expect: Zip/Postal Code textbox is visible
    - expect: Label 'Zip/Postal Code' is displayed
    - expect: Field is empty by default
  5. Verify form buttons are present
    - expect: 'Cancel' button is visible (with back arrow icon)
    - expect: 'Continue' button is visible and enabled by default

#### 2.2. AC2.2 - Verify form accepts valid data entry

**File:** `tests/checkout/ac2-valid-form-entry.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Checkout form is displayed and ready for input
  2. Enter 'John' in First Name field
    - expect: Text 'John' is entered in the First Name field
    - expect: Text is displayed as user types
  3. Enter 'Doe' in Last Name field
    - expect: Text 'Doe' is entered in the Last Name field
  4. Enter '12345' in Zip/Postal Code field
    - expect: Text '12345' is entered in the Zip Code field
  5. Click 'Continue' button
    - expect: Form is submitted successfully
    - expect: User is redirected to checkout step two (checkout-step-two.html)
    - expect: No error message is displayed

#### 2.3. AC2.3 - Verify mandatory field validation (First Name)

**File:** `tests/checkout/ac2-validation-first-name.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Checkout form is loaded
  2. Leave First Name field empty and fill Last Name ('Doe') and Zip Code ('12345')
    - expect: Last Name and Zip Code fields contain values
    - expect: First Name remains empty
  3. Click 'Continue' button
    - expect: Form submission is prevented
    - expect: Error message appears: 'First Name is required'
    - expect: User remains on checkout step one page
  4. Enter 'Jane' in First Name field
    - expect: Error message disappears
    - expect: Form can now be submitted
  5. Click 'Continue' button again
    - expect: Form is submitted successfully
    - expect: User is redirected to checkout step two

#### 2.4. AC2.4 - Verify mandatory field validation (Last Name)

**File:** `tests/checkout/ac2-validation-last-name.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Checkout form is loaded
  2. Fill First Name ('John') and Zip Code ('12345'), leave Last Name empty
    - expect: First Name and Zip Code are filled
    - expect: Last Name field is empty
  3. Click 'Continue' button
    - expect: Form submission is prevented
    - expect: Error message appears: 'Last Name is required'
    - expect: User remains on checkout step one page
  4. Enter 'Smith' in Last Name field
    - expect: Error message disappears
  5. Click 'Continue' button
    - expect: Form is submitted successfully

#### 2.5. AC2.5 - Verify mandatory field validation (Zip Code)

**File:** `tests/checkout/ac2-validation-zip-code.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Checkout form is loaded
  2. Fill First Name ('John') and Last Name ('Doe'), leave Zip Code empty
    - expect: First Name and Last Name are filled
    - expect: Zip Code field is empty
  3. Click 'Continue' button
    - expect: Form submission is prevented
    - expect: Error message appears: 'Postal Code is required'
    - expect: User remains on checkout step one page
  4. Enter '90210' in Zip Code field
    - expect: Error message disappears
  5. Click 'Continue' button
    - expect: Form is submitted successfully

#### 2.6. AC2.6 - Verify all fields required validation (all empty)

**File:** `tests/checkout/ac2-validation-all-empty.spec.ts`

**Steps:**
  1. Navigate to checkout step one page with all fields empty
    - expect: All form fields are empty
  2. Click 'Continue' button without filling any fields
    - expect: Form submission is prevented
    - expect: Error message for first empty field is displayed (typically First Name)
    - expect: User remains on checkout form

#### 2.7. AC2.7 - Verify form field length limits and special characters

**File:** `tests/checkout/ac2-field-special-characters.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Checkout form is loaded
  2. Enter name with special characters: '@John#' in First Name field
    - expect: Special characters are accepted or filtered
    - expect: User can proceed with checkout
  3. Enter name with numbers: '123' in Last Name field
    - expect: Numbers are accepted in Last Name field
  4. Enter postal code with letters: 'ABC123' in Zip Code field
    - expect: Value is accepted or validation error is shown if format is strict
  5. Fill form with valid required data and continue
    - expect: Form accepts the input and proceeds to next step

#### 2.8. AC2.8 - Verify form field clearing and re-entry

**File:** `tests/checkout/ac2-field-clearing.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Form is loaded
  2. Enter 'John' in First Name, then clear it by selecting all and deleting
    - expect: Field becomes empty after clearing
  3. Re-enter 'Jane' in the now-empty First Name field
    - expect: New text 'Jane' is entered successfully
  4. Enter 'Smith', '54321' in other fields and click Continue
    - expect: Form is submitted successfully with the new values

### 3. AC3: Order Overview

**Seed:** `tests/seed.spec.ts`

#### 3.1. AC3.1 - Verify order summary displays correct items and quantities

**File:** `tests/overview/ac3-order-summary.spec.ts`

**Steps:**
  1. Login, add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' to cart
    - expect: Both items are added to cart
  2. Proceed through checkout (fill information form) to reach checkout step two
    - expect: Checkout Overview page loads (checkout-step-two.html)
    - expect: Page title shows 'Checkout: Overview'
  3. Verify order summary section displays both items
    - expect: 'Sauce Labs Backpack' is listed with quantity '1'
    - expect: 'Sauce Labs Bike Light' is listed with quantity '1'
    - expect: Items are displayed in a clear table format
  4. Verify item details and prices match cart page
    - expect: Backpack price shows '$29.99'
    - expect: Bike Light price shows '$9.99'
    - expect: Product descriptions are visible if applicable
  5. Verify item prices are correct for the quantities
    - expect: Item price × Quantity = Line total for each item

#### 3.2. AC3.2 - Verify payment information is displayed

**File:** `tests/overview/ac3-payment-info.spec.ts`

**Steps:**
  1. Reach checkout overview page with items in cart
    - expect: Checkout overview page is displayed
  2. Verify 'Payment Information:' section is present
    - expect: Section heading 'Payment Information:' is visible
    - expect: Payment method is displayed below the heading
  3. Verify payment method details are shown
    - expect: Payment method is shown as 'SauceCard #31337' or similar
    - expect: No actual card details are exposed
    - expect: Payment info is in a secure format

#### 3.3. AC3.3 - Verify shipping information is displayed

**File:** `tests/overview/ac3-shipping-info.spec.ts`

**Steps:**
  1. Reach checkout overview page
    - expect: Checkout overview page is displayed with all sections
  2. Verify 'Shipping Information:' section is present
    - expect: Section heading 'Shipping Information:' is visible
  3. Verify shipping method details are shown
    - expect: Shipping method is displayed as 'Free Pony Express Delivery!' or similar
    - expect: Shipping cost is indicated (free or amount)

#### 3.4. AC3.4 - Verify price breakdown (Subtotal, Tax, Total)

**File:** `tests/overview/ac3-price-breakdown.spec.ts`

**Steps:**
  1. Add items to cart: Backpack ($29.99) and Bike Light ($9.99)
    - expect: Items are added to cart
  2. Proceed to checkout overview page
    - expect: Overview page is displayed
  3. Verify 'Price Total' section displays item subtotal
    - expect: 'Item total:' label is shown
    - expect: Item total amount is '$39.98' (29.99 + 9.99)
  4. Verify tax calculation is displayed
    - expect: 'Tax:' label is shown
    - expect: Tax amount is calculated (typically 10% or as per business rule)
    - expect: Tax for this order is '$3.20' (approximately 8% of $39.98)
  5. Verify grand total is displayed correctly
    - expect: 'Total:' label is shown
    - expect: Total amount is '$43.18' (39.98 + 3.20)
    - expect: Total = Subtotal + Tax
  6. Verify all amounts are displayed in correct currency format
    - expect: All amounts show '$' symbol
    - expect: Amounts are formatted with two decimal places (e.g., $39.98)

#### 3.5. AC3.5 - Verify price calculations with different item combinations

**File:** `tests/overview/ac3-price-calculation-multiple.spec.ts`

**Steps:**
  1. Clear cart and add three items: Backpack ($29.99), Bike Light ($9.99), Bolt T-Shirt ($15.99)
    - expect: All three items are in cart
  2. Proceed to checkout overview
    - expect: Overview page shows all three items
  3. Verify subtotal calculation: 29.99 + 9.99 + 15.99 = $55.97
    - expect: Item total shows '$55.97'
  4. Verify tax calculation for the subtotal
    - expect: Tax is calculated correctly based on subtotal
    - expect: For $55.97, tax should be approximately $4.48
  5. Verify total: $55.97 + $4.48 = $60.45
    - expect: Total is displayed correctly as '$60.45'

#### 3.6. AC3.6 - Verify checkout overview navigation

**File:** `tests/overview/ac3-overview-navigation.spec.ts`

**Steps:**
  1. Reach checkout overview page
    - expect: Overview page is displayed
  2. Verify 'Cancel' button is present
    - expect: 'Cancel' button (with back arrow) is visible and clickable
  3. Click 'Cancel' button
    - expect: User is redirected back to checkout step one (checkout-step-one.html)
    - expect: Previously entered information may be retained or cleared based on design
  4. Navigate back to checkout overview page (re-enter information)
    - expect: Overview page is displayed again
  5. Verify 'Finish' button is present
    - expect: 'Finish' button is visible and clickable
  6. Click 'Finish' button
    - expect: Order is processed
    - expect: User is redirected to checkout complete page (checkout-complete.html)

### 4. AC4: Order Completion

**Seed:** `tests/seed.spec.ts`

#### 4.1. AC4.1 - Verify success confirmation message is displayed

**File:** `tests/complete/ac4-success-message.spec.ts`

**Steps:**
  1. Complete full checkout flow: login, add items, fill information, review order, click Finish
    - expect: Order is processed successfully
  2. Verify page redirects to checkout complete page
    - expect: URL changes to checkout-complete.html
    - expect: Page title shows 'Checkout: Complete!'
  3. Verify success heading is displayed
    - expect: Heading 'Thank you for your order!' is visible
    - expect: Heading is prominent and clearly visible
  4. Verify order confirmation message
    - expect: Message 'Your order has been dispatched, and will arrive just as fast as the pony can get there!' is displayed
    - expect: Message confirms order has been placed
  5. Verify pony express image or confirmation icon is displayed
    - expect: Pony Express delivery confirmation image is visible
    - expect: Visual indicator of successful order completion is present

#### 4.2. AC4.2 - Verify 'Back Home' button functionality

**File:** `tests/complete/ac4-back-home-button.spec.ts`

**Steps:**
  1. Reach checkout complete page after successful order
    - expect: Completion page is displayed with success message
  2. Verify 'Back Home' button is present
    - expect: 'Back Home' button is visible and clickable
  3. Click 'Back Home' button
    - expect: User is redirected to inventory page (inventory.html)
    - expect: Shopping cart is cleared (cart badge shows '0' or is not visible)
  4. Verify user is on inventory page and can continue shopping
    - expect: All products are displayed
    - expect: User can add items to cart again
    - expect: No order data is shown on inventory page

#### 4.3. AC4.3 - Verify order data is not retained after completion

**File:** `tests/complete/ac4-order-data-cleared.spec.ts`

**Steps:**
  1. Complete checkout and reach order completion page
    - expect: Order completion page is displayed
  2. Click 'Back Home' to return to inventory
    - expect: User is on inventory page with cleared cart
  3. Navigate back to cart page
    - expect: Cart page is empty (no items shown)
    - expect: Cart badge shows '0'
  4. Verify checkout cannot be accessed without items in cart
    - expect: Checkout button is disabled or not available
    - expect: User must add items to cart before accessing checkout

### 5. AC5: Error Handling and Validation

**Seed:** `tests/seed.spec.ts`

#### 5.1. AC5.1 - Verify validation with only whitespace in fields

**File:** `tests/errors/ac5-whitespace-validation.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Checkout form is loaded
  2. Enter only spaces in First Name field: '    '
    - expect: Spaces are entered in the field
  3. Fill Last Name with 'Doe' and Zip with '12345'
    - expect: Other fields are filled
  4. Click 'Continue' button
    - expect: Form validation fails
    - expect: Error message indicates First Name is invalid (whitespace only)
    - expect: User remains on checkout page
  5. Enter valid name 'John' in First Name
    - expect: Valid input is accepted
  6. Click 'Continue'
    - expect: Form is submitted successfully

#### 5.2. AC5.2 - Verify validation with extra long names

**File:** `tests/errors/ac5-long-field-validation.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Form is loaded
  2. Enter very long string in First Name: 'JohnJohnJohnJohnJohnJohnJohnJohnJohnJohn' (40+ characters)
    - expect: Field accepts or truncates the input based on max length
  3. Fill other required fields with valid data
    - expect: All fields are filled
  4. Click 'Continue'
    - expect: Form either accepts the input or shows validation error
    - expect: Behavior is consistent with field length requirements

#### 5.3. AC5.3 - Verify validation with special characters in name fields

**File:** `tests/errors/ac5-special-chars-names.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Enter special characters in First Name: 'John@#$%'
    - expect: Special characters are entered
  3. Fill Last Name with 'O'Brien' (apostrophe)
    - expect: Apostrophe is accepted (common in names)
  4. Fill Zip with valid code '12345'
    - expect: Zip code is filled
  5. Click 'Continue'
    - expect: Form either accepts special characters in names or shows validation error
    - expect: Error message is clear if special characters are not allowed

#### 5.4. AC5.4 - Verify validation with numeric values in name fields

**File:** `tests/errors/ac5-numeric-names.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Enter only numbers in First Name: '12345'
    - expect: Numbers are entered in field
  3. Fill Last Name with 'Smith' and Zip with '12345'
    - expect: Other fields are filled with valid data
  4. Click 'Continue'
    - expect: Form either accepts numeric names or shows validation error
    - expect: If validation fails, error message clarifies the issue

#### 5.5. AC5.5 - Verify validation with invalid zip code formats

**File:** `tests/errors/ac5-invalid-zip-format.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Fill First Name with 'John' and Last Name with 'Doe'
    - expect: Name fields are filled
  3. Enter invalid zip format: 'ABCDE' in Zip Code field
    - expect: Input is entered in field
  4. Click 'Continue'
    - expect: Form either accepts alphanumeric zip or shows validation error
    - expect: If zip format is enforced, error message indicates expected format
  5. Clear Zip field and enter 'AB123' (mixed alphanumeric)
    - expect: Input is entered
  6. Click 'Continue'
    - expect: Validation result is consistent with zip code format rules

#### 5.6. AC5.6 - Verify validation with single character entries

**File:** `tests/errors/ac5-single-char-validation.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Enter 'A' (single character) in First Name
    - expect: Single character is accepted
  3. Enter 'B' in Last Name and '1' in Zip Code
    - expect: Single character inputs are entered
  4. Click 'Continue'
    - expect: Form either accepts single-character entries or shows validation error
    - expect: Minimum length requirement is enforced consistently

#### 5.7. AC5.7 - Verify error message clarity and visibility

**File:** `tests/errors/ac5-error-message-visibility.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Try to submit form with all fields empty
    - expect: Form submission is prevented
  3. Verify error message is displayed
    - expect: Error message is visible on the page
    - expect: Message clearly indicates which field is missing or invalid
    - expect: Error message text is readable and positioned near the error field
  4. Verify error message remains until field is corrected
    - expect: Error message persists until valid data is entered
    - expect: Error message clears when field is corrected

#### 5.8. AC5.8 - Verify form behavior with rapid field switching

**File:** `tests/errors/ac5-field-switching.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Click on First Name field, type 'John', then quickly click Last Name field without finishing input
    - expect: Focus switches between fields
    - expect: Previous field value is retained
  3. Type 'Doe' in Last Name, then click Zip Code field
    - expect: Last Name value is retained
  4. Type '12345' in Zip Code field
    - expect: All field values are retained
  5. Click 'Continue'
    - expect: Form is submitted with all entered values
    - expect: No data loss occurs from field switching

#### 5.9. AC5.9 - Verify no sensitive data exposure in error messages

**File:** `tests/errors/ac5-no-data-exposure.spec.ts`

**Steps:**
  1. Navigate to checkout form and trigger validation error by submitting empty form
    - expect: Error message is displayed
  2. Verify error messages do not contain or expose
    - expect: Error messages do not show database schema information
    - expect: Error messages do not show system paths or technical details
    - expect: Error messages are user-friendly and generic when appropriate
  3. Fill form with data and check page source or network requests
    - expect: No sensitive form data is logged in console errors
    - expect: No sensitive information is exposed in error responses

#### 5.10. AC5.10 - Verify form recovery after validation failure

**File:** `tests/errors/ac5-form-recovery.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is loaded
  2. Fill First Name with 'John' and Last Name with 'Doe', leave Zip Code empty
    - expect: Partial form is filled
  3. Click 'Continue' to trigger validation error
    - expect: Form submission fails
    - expect: Error message indicates Zip Code is required
  4. Verify previously entered data is retained in form
    - expect: First Name still shows 'John'
    - expect: Last Name still shows 'Doe'
    - expect: User does not need to re-enter valid fields
  5. Fill Zip Code with '12345' and click 'Continue'
    - expect: Form is submitted successfully with all data

### 6. Additional Scenarios: Navigation and UI Validation

**Seed:** `tests/seed.spec.ts`

#### 6.1. NAV.1 - Verify checkout flow cannot be started with empty cart

**File:** `tests/navigation/nav-empty-cart-checkout.spec.ts`

**Steps:**
  1. Login to application
    - expect: User is logged in on inventory page
  2. Navigate to cart page without adding items
    - expect: Cart page loads with empty cart state
  3. Verify 'Checkout' button is disabled or not available
    - expect: Checkout button is either disabled (grayed out) or not visible
    - expect: User cannot proceed to checkout with empty cart

#### 6.2. NAV.2 - Verify back/cancel navigation throughout checkout flow

**File:** `tests/navigation/nav-cancel-flow.spec.ts`

**Steps:**
  1. Add items to cart and proceed to checkout step one
    - expect: Checkout step one page is displayed
  2. Fill checkout information form completely
    - expect: All required fields are filled
  3. Click 'Cancel' button
    - expect: User is redirected to cart page (or inventory page)
    - expect: Cart still contains added items
  4. Click 'Checkout' again and proceed to step two
    - expect: Checkout can be restarted successfully
  5. On step two, click 'Cancel' button
    - expect: User is redirected back to step one
    - expect: Previously filled information may be retained

#### 6.3. NAV.3 - Verify page headers and breadcrumb navigation

**File:** `tests/navigation/nav-page-headers.spec.ts`

**Steps:**
  1. Add items and navigate to cart page
    - expect: Page title/header shows 'Your Cart'
  2. Click 'Checkout'
    - expect: Page title/header shows 'Checkout: Your Information'
  3. Fill form and click 'Continue'
    - expect: Page title/header shows 'Checkout: Overview'
  4. Click 'Finish'
    - expect: Page title/header shows 'Checkout: Complete!'
  5. Verify each page clearly indicates where user is in the checkout process
    - expect: Page headers accurately reflect current step
    - expect: User can understand progress through checkout

#### 6.4. NAV.4 - Verify hamburger menu visibility and functionality during checkout

**File:** `tests/navigation/nav-menu-during-checkout.spec.ts`

**Steps:**
  1. Add items and navigate through checkout flow
    - expect: On all checkout pages, user is still on application
  2. Verify hamburger menu ('Open Menu') is visible on checkout step one
    - expect: Menu button is present
  3. Click menu button to see options
    - expect: Menu opens (may show logout option)
    - expect: Menu functionality works during checkout
  4. Verify menu is visible on checkout step two and complete pages
    - expect: Menu button is consistently available across all pages

#### 6.5. NAV.5 - Verify cart icon and count visibility throughout checkout

**File:** `tests/navigation/nav-cart-icon-visibility.spec.ts`

**Steps:**
  1. Add 2 items to cart
    - expect: Cart count badge shows '2'
  2. Navigate to checkout step one
    - expect: Cart count is still visible in header
    - expect: Count shows '2'
  3. Click on cart icon during checkout
    - expect: User is taken back to cart page
    - expect: Items are still in cart
  4. Complete checkout to order complete page
    - expect: After completing order, cart count is reset
  5. Click 'Back Home'
    - expect: Cart count shows '0' on inventory page

#### 6.6. UI.1 - Verify form input field styling and states

**File:** `tests/ui/ui-form-field-styling.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Form is displayed
  2. Observe initial state of all form fields
    - expect: Fields are visible and clearly defined
    - expect: Fields appear empty and ready for input
    - expect: Fields have appropriate styling (borders, padding)
  3. Click on First Name field to focus it
    - expect: Field shows focus state (border highlight, cursor visible)
    - expect: Field is ready for text input
  4. Type text in field
    - expect: Text is entered and visible
    - expect: Field styling remains consistent
  5. Click on another field
    - expect: First field loses focus
    - expect: New field gains focus
    - expect: Focus styling changes appropriately

#### 6.7. UI.2 - Verify button states (enabled, disabled, hover)

**File:** `tests/ui/ui-button-states.spec.ts`

**Steps:**
  1. Navigate to checkout step one page
    - expect: Form and buttons are displayed
  2. Verify 'Continue' button appears clickable (enabled state)
    - expect: Button appears active (not grayed out)
    - expect: Button has visible hover styling
  3. Hover over 'Continue' button with mouse
    - expect: Button shows hover state styling (color change, underline, etc.)
    - expect: Cursor changes to pointer
  4. Fill form completely and observe 'Continue' button state
    - expect: Button remains enabled and clickable
  5. Verify 'Cancel' button styling
    - expect: Cancel button appears distinct from Continue button
    - expect: Button is clickable and shows hover state

#### 6.8. UI.3 - Verify responsive layout on different screen widths

**File:** `tests/ui/ui-responsive-layout.spec.ts`

**Steps:**
  1. On checkout step one, verify form layout at full width (1920px viewport)
    - expect: Form fields are properly spaced and readable
    - expect: Buttons are accessible and well-positioned
  2. Observe checkout step two (overview) at full width
    - expect: Order summary and totals are clearly visible
    - expect: All information fits without horizontal scrolling
  3. Verify all text, inputs, and buttons are accessible without overflow
    - expect: Content does not overflow off-screen
    - expect: All interactive elements are usable
  4. Verify footer is visible or accessible at bottom of all pages
    - expect: Footer with social links and copyright is present

#### 6.9. UI.4 - Verify consistent branding and color scheme throughout checkout

**File:** `tests/ui/ui-consistent-branding.spec.ts`

**Steps:**
  1. Navigate through all checkout pages: cart, step one, step two, complete
    - expect: All pages are displayed
  2. Verify Swag Labs logo is visible on each page
    - expect: Logo appears consistently in header
    - expect: Logo is clickable and returns to home/inventory
  3. Verify color scheme is consistent across all pages
    - expect: Button colors match brand guidelines
    - expect: Text colors are consistent
    - expect: Backgrounds use same color palette
  4. Verify font styling is consistent
    - expect: Fonts used for headings are consistent
    - expect: Body text uses same font family throughout
    - expect: Font sizes are appropriate and readable
