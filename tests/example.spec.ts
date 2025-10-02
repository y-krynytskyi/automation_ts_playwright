import { test, expect } from '@playwright/test';
import { LoginPage } from '../project/pages/LoginPage';
import { HeaderComponent } from '../project/components/HeaderComponent';

test('User logged in on site', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const headerComponent = new HeaderComponent(page);

  await test.step('Go to home page', async () => {
    await headerComponent.goto();
  });

  await test.step('Click login button on header component', async () => {
    await headerComponent.clickLoginButton();
  });

  await test.step('Fill email', async () => {
    await loginPage.fillEmail('yuri.krynytsky@gmail.com');
  });

  await test.step('Fill password', async () => {
    
    await loginPage.fillPassword('W5BI42');
  });

  await test.step('Click login button', async () => {
    await loginPage.clickLoginButton();
  });

  await expect(page.getByRole('button', { name: 'account' })).toBeVisible();
});