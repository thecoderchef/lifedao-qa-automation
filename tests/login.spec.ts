import { test, expect } from '@playwright/test';

test.describe('LifeDAO UAT Login Flow', () => {

  test('Successful login with valid credentials', async ({ page }) => {
    // Navigate to the sign-in page
    await page.goto('https://uat.thelifedao.io/app/sign-in', { waitUntil: 'domcontentloaded' });

    // Locate and fill in login fields
    const emailField = page.locator('input[placeholder="Enter your email"][name="email"]');
    const passwordField = page.locator('input[name="password"]');
    await expect(emailField).toBeVisible({ timeout: 60000 });

    await emailField.fill('sunny.ogbari@gmail.com');
    await passwordField.fill('erephizy123!');

    // Click the login button
    const loginButton = page.locator('button[type="submit"]');
    await expect(loginButton).toBeVisible({ timeout: 30000 });

    await Promise.all([
      page.waitForURL('https://uat.thelifedao.io/app', { timeout: 60000 }),
      loginButton.click(),
    ]);

    // Verify that the dashboard has loaded
    const dashboardElement = page.locator('text=Open Wallet, text=Dashboard, text=Pioneers, text=Metrics');
    await expect(dashboardElement.first()).toBeVisible({ timeout: 90000 });

    // Capture a screenshot for reference
    await page.screenshot({ path: 'login-success.png', fullPage: true });

    console.log('Login successful — dashboard loaded correctly.');
  });

  test('Invalid credentials should display an error message', async ({ page }) => {
    // Navigate to the sign-in page
    await page.goto('https://uat.thelifedao.io/app/sign-in', { waitUntil: 'domcontentloaded' });

    // Enter incorrect login details
    const emailField = page.locator('input[placeholder="Enter your email"][name="email"]');
    const passwordField = page.locator('input[name="password"]');
    await expect(emailField).toBeVisible({ timeout: 30000 });

    await emailField.fill('wrong.email@example.com');
    await passwordField.fill('wrongpassword123');

    // Attempt to sign in
    const loginButton = page.locator('button[type="submit"]');
    await expect(loginButton).toBeVisible({ timeout: 30000 });
    await loginButton.click();

    // Validate error message
    const errorMessage = page.locator('text=Invalid email or password, text=Invalid credentials, text=Incorrect login details');
    await expect(errorMessage.first()).toBeVisible({ timeout: 15000 });

    await page.screenshot({ path: 'login-failed.png', fullPage: true });

    console.log('Invalid login attempt — error message displayed as expected.');
  });

  test('Empty fields should trigger validation messages', async ({ page }) => {
    // Navigate to the sign-in page
    await page.goto('https://uat.thelifedao.io/app/sign-in', { waitUntil: 'domcontentloaded' });

    // Ensure input fields are visible
    const emailField = page.locator('input[placeholder="Enter your email"][name="email"]');
    const passwordField = page.locator('input[name="password"]');
    await expect(emailField).toBeVisible({ timeout: 30000 });
    await expect(passwordField).toBeVisible({ timeout: 30000 });

    // Attempt login without filling fields
    const loginButton = page.locator('button[type="submit"]');
    await expect(loginButton).toBeVisible({ timeout: 30000 });
    await loginButton.click();

    // Verify field validation messages
    const validationMessage = page.locator('text=Email is required, text=Password is required, text=Please enter your credentials');
    await expect(validationMessage.first()).toBeVisible({ timeout: 15000 });

    await page.screenshot({ path: 'login-empty-fields.png', fullPage: true });

    console.log('Empty field validation messages displayed correctly.');
  });

});
