import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly dashboard: Locator;
  readonly userEmail: Locator;
  readonly menuButton: Locator;
  readonly accountMenu: Locator;
  readonly logoutOption: Locator;
  readonly userProfile: Locator;
  readonly profileButton: Locator;
  readonly profileMenu: Locator;

  constructor(private page: Page) {
    this.dashboard = page.locator('#dashboard');
    this.userEmail = page.locator('#userEmail');
    this.menuButton = page.locator('#menuButton');
    this.accountMenu = page.locator('#accountMenu');
    this.logoutOption = page.locator('#logoutOption');
    this.userProfile = page.locator('#userProfile');
    this.profileButton = page.locator('#profileButton');
    this.profileMenu = page.locator('#profileMenu');
  }

  /** Waits for the menu button's data-initialized attribute before interacting */
  async openAccountMenu() {
    await this.page.locator('#menuButton[data-initialized="true"]').waitFor({ state: 'visible' });
    await this.menuButton.click();
  }

  async logoutViaProfile() {
    await this.profileButton.click();
    await this.page.getByText('Logout').click();
  }
}
