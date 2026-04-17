import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/loginPage';
import { DashboardPage } from '@pages/dashboardPage';
import { ForgotPasswordPage } from '@pages/forgotPasswordPage';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  forgotPasswordPage: ForgotPasswordPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
});

export { expect } from '@playwright/test';
