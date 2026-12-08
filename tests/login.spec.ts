import { test, expect } from '@playwright/test';

const VALID_USER = 'tomsmith';
const VALID_PASS = 'SuperSecretPassword!';

test.describe('the-internet: login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('valid credentials -> secure area', async ({ page }) => {
    await page.getByLabel('Username').fill(VALID_USER);
    await page.getByLabel('Password').fill(VALID_PASS);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('invalid username -> error, stay on /login', async ({ page }) => {
    await page.getByLabel('Username').fill('wrong');
    await page.getByLabel('Password').fill(VALID_PASS);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('invalid password -> error, stay on /login', async ({ page }) => {
    await page.getByLabel('Username').fill(VALID_USER);
    await page.getByLabel('Password').fill('wrong');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });

  test('empty fields -> username error', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('logout returns to /login', async ({ page }) => {
    await page.getByLabel('Username').fill(VALID_USER);
    await page.getByLabel('Password').fill(VALID_PASS);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });
});