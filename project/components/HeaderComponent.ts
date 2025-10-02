import { expect, type Locator, type Page } from '@playwright/test';

export class HeaderComponent {
  readonly page: Page;
  readonly logginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logginButton = page.getByRole('link', { name: 'Вхід account' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickLoginButton() {
    this.logginButton.click();
  }
}