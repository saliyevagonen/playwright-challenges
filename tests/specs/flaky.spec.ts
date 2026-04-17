import { expect, test } from '@playwright/test';

// Login 3 times successfully
test('Login multiple times successfully @c1', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Try Challenge 1' }).click();
  for (let i = 1; i <= 3; i++) {
    await page.locator('#email').fill(`test${i}@example.com`);
    await page.locator('#password').fill(`password${i}`);
    await page.locator('#submitButton').click();
    await expect(page.locator('#successMessage')).toBeVisible();
    await expect(page.locator('#successMessage')).toContainText('Successfully submitted!');
    await expect(page.locator('#successMessage')).toContainText(`Email: test${i}@example.com`);
    await expect(page.locator('#successMessage')).toContainText(`Password: password${i}`);
    // Wait for success overlay to disappear and form to reset before next iteration
    if (i < 3) {
      await expect(page.locator('#successMessage')).toBeHidden();
    }
  }
});

// Login and logout successfully with animated form and delayed loading
test('Login animated form and logout successfully @c2', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Try Challenge 2' }).click();
  await page.locator('#email').fill('test1@example.com');
  await page.locator('#password').fill('password1');
  // Submit button has 7s CSS animation — Playwright waits for it to stop moving
  await page.locator('#submitButton').click({ timeout: 10000 });
  // Wait for dashboard to appear after 1s delay
  await expect(page.locator('#dashboard')).toBeVisible();
  await expect(page.locator('#userEmail')).toContainText('test1@example.com');
  // Wait for menu to become functional (data-initialized set after 1s delay)
  await expect(page.locator('#menuButton[data-initialized="true"]')).toBeVisible();
  await page.locator('#menuButton').click();
  await expect(page.locator('#accountMenu')).toBeVisible();
  await page.locator('#logoutOption').click();
  await expect(page.locator('#loginForm')).toBeVisible();
});

// Forgot password flow with proper assertions
test('Forgot password @c3', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Try Challenge 3' }).click();
  await page.getByRole('button', { name: 'Forgot Password?' }).click();
  // Wait for innerHTML swap (100ms setTimeout) to complete before filling new form
  await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
  await page.locator('#email').fill('test@example.com');
  await page.getByRole('button', { name: 'Reset Password' }).click();
  await expect(page.getByRole('heading', { name: 'Success!' })).toBeVisible();
  await expect(page.locator('#mainContent')).toContainText('Password reset link sent!');
  await expect(page.locator('#mainContent')).toContainText('test@example.com');
});

// Login and logout with app ready state check
test('Login and logout @c4', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Try Challenge 4' }).click();
  // Wait for app to be fully initialized with event handlers attached
  await page.waitForFunction('window.isAppReady === true');
  // setupEventHandlers is called by setInterval(100ms) after isAppReady — yield to browser event loop
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 300)));
  await page.locator('#email').fill('test@example.com');
  await page.locator('#password').fill('password');
  await page.locator('#submitButton').click();
  await expect(page.locator('#userProfile')).toBeVisible();
  await expect(page.locator('#userEmail')).toContainText('test@example.com');
  await page.locator('#profileButton').click();
  await expect(page.locator('#profileMenu')).toBeVisible();
  await page.getByText('Logout').click();
  await expect(page.locator('#loginForm')).toBeVisible();
});
