import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly logginFormHeader: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logginFormHeader = page.getByRole('heading', { name: 'Вхід' });
    this.emailInput = page.getByRole('textbox', { name: 'E-mail' });
    this.passwordInput = page.getByRole('textbox', { name: 'Пароль' });
    this.loginButton = page.getByRole('button', { name: 'Увійти', exact: true });
  }

  async goto() {
    await this.page.goto('https://www.tablycjakalorijnosti.com.ua/login');
  }

  async fillEmail(email: string) {
    this.emailInput.click();
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string) {
    this.passwordInput.click();
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    this.loginButton.click()
  }
}