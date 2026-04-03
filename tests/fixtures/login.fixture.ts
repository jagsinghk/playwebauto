import { expect, test as base } from '@playwright/test';

type LoginFixtures = {
  loggedInPage: void;
};

export const test = base.extend<LoginFixtures>({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();

    await use();
  }
});

export { expect };