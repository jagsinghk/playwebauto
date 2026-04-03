import { expect, test } from './fixtures/login.fixture';
import { checkoutData } from './test-data/checkout.data';

test.describe('Sauce Demo valid login', () => {
  test('standard user can login successfully', async ({ loggedInPage }) => {

  
  });
});

test.describe('Sauce Demo invalid login', () => {
  test('locked out user', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Sorry, this user has been locked out');
  
  });
});

test.describe('Sauce Demo ', () => {
  test('view tshirt, add it to cart and checkout', async ({ page, loggedInPage }) => {
    void loggedInPage;
    await page.getByText('Sauce Labs Backpack').click();
    await expect(page.locator('[data-test="inventory-item-name"]'))
        .toHaveText('Sauce Labs Backpack');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.click('[data-test="shopping-cart-link"]');
    await expect(page.getByText('Your Cart')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]'))
        .toHaveText('1'); 
     await expect(page.locator('[data-test="inventory-item-name"]'))
    .toHaveText('Sauce Labs Backpack');
    // Verify item price
    await expect(page.locator('[data-test="inventory-item-price"]'))
    .toHaveText('$29.99');
    await page.getByRole('button', { name: 'Checkout' }).click();
    // Checkout: Your Information
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();
    await page.fill('[data-test="firstName"]', checkoutData.standardUser.firstName);
    await page.fill('[data-test="lastName"]', checkoutData.standardUser.lastName);
    await page.fill('[data-test="postalCode"]', checkoutData.standardUser.postalCode);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-price"]'))
    .toHaveText('$29.99');
    await expect(page.locator('[data-test="total-label"]'))
    .toHaveText('Total: $32.39');
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByText('Checkout: Complete!')).toBeVisible();
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });
});


test.describe('Sauce Demo', () => {
  test('standard user can add all products to cart and remove them', async ({ page, loggedInPage }) => {
    void loggedInPage;

    const addToCartButtons = [
    'add-to-cart-sauce-labs-backpack',
    'add-to-cart-sauce-labs-bike-light',
    'add-to-cart-sauce-labs-bolt-t-shirt',
    'add-to-cart-sauce-labs-fleece-jacket',
    'add-to-cart-sauce-labs-onesie',
    'add-to-cart-test.allthethings()-t-shirt-(red)'
    ];

    // Loop through and click each button
    for (const button of addToCartButtons) {
    await page.click(`[data-test="${button}"]`);
    }

    await expect(page.locator('[data-test="shopping-cart-badge"]'))
        .toHaveText('6');
    

    // Verify cart badge is gone (no items left)
            
    const removeFromCartButtons = [
    'remove-sauce-labs-backpack',
    'remove-sauce-labs-bike-light',
    'remove-sauce-labs-bolt-t-shirt',
    'remove-sauce-labs-fleece-jacket',
    'remove-sauce-labs-onesie',
    'remove-test.allthethings()-t-shirt-(red)'
    ];

    // Loop through and click each button
    for (const button of removeFromCartButtons) {
    await page.click(`[data-test="${button}"]`);
    }
    
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);

    //await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeHidden();

  
  });
});

test.describe('Sauce Demo', () => {
  test('check about page', async ({ page, loggedInPage }) => {
    void loggedInPage;

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('https://saucelabs.com/');


  
  });
});

test.describe('Sauce Demo', () => {
  test('standard user can login and logout successfully', async ({ page, loggedInPage }) => {
    void loggedInPage;

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();
     const loginButton = page.locator('[data-test="login-button"]');

  // Assert that it is visible
    await expect(loginButton).toBeVisible();


  
  });
});