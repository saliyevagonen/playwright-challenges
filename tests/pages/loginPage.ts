import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly loginForm: Locator;
  readonly forgotPasswordButton: Locator;

  constructor(private page: Page) {
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submitButton');
    this.successMessage = page.locator('#successMessage');
    this.loginForm = page.locator('#loginForm');
    this.forgotPasswordButton = page.getByRole('button', { name: 'Forgot Password?' });
  }

  async navigateTo(challengeLink: string) {
    await this.page.goto('/');
    await this.page.getByRole('link', { name: challengeLink }).click();
  }

  async login(email: string, password: string, options?: Parameters<Locator['click']>[0]) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click(options);
  }

  /** Waits for window.isAppReady and the subsequent setInterval that wires up event handlers */
  async waitForAppReady() {
    await this.page.waitForFunction('window.isAppReady === true');
    await this.page.evaluate(() => new Promise(resolve => setTimeout(resolve, 300)));
  }
}
