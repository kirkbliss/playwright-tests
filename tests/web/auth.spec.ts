import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { DashboardPage } from '../../pages/dashboard.page';

test.describe('Authentication', () => {

  test('valid login redirects to dashboard and shows welcome message', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('admin', 'admin123');

    await expect(page).toHaveURL('/dashboard');
    const dashboard = new DashboardPage(page);
    await expect(dashboard.welcomeMessage).toContainText('Welcome, admin!');
  });

  test('invalid login shows error message and stays on login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('admin', 'wrongpassword');

    await expect(page).toHaveURL('/login');
    await expect(login.errorMessage).toBeVisible();
    await expect(login.errorMessage).toContainText('Invalid username or password.');
  });

  test('unauthenticated access to dashboard redirects to login', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL('/login');
  });

  test('logout redirects back to login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('testuser', 'password123');
    await expect(page).toHaveURL('/dashboard');

    const dashboard = new DashboardPage(page);
    await dashboard.logout();

    await expect(page).toHaveURL('/login');
  });

});
