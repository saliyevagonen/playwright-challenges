import { type Locator, type Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly resetHeading: Locator;
  readonly emailInput: Locator;
  readonly resetButton: Locator;
  readonly successHeading: Locator;
  readonly mainContent: Locator;

  constructor(page: Page) {
    this.resetHeading = page.getByRole('heading', { name: 'Reset Password' });
    this.emailInput = page.locator('#email');
    this.resetButton = page.getByRole('button', { name: 'Reset Password' });
    this.successHeading = page.getByRole('heading', { name: 'Success!' });
    this.mainContent = page.locator('#mainContent');
  }

  /** Waits for innerHTML swap (100ms setTimeout) before filling the reset form */
  async submitReset(email: string) {
    await this.resetHeading.waitFor({ state: 'visible' });
    await this.emailInput.fill(email);
    await this.resetButton.click();
  }
}
