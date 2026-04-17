import { expect, test } from '@fixturesetup';
import { CHALLENGES, USERS } from '@testdata/testData';

test.describe('Challenge 2 - Animated Form', () => {
  test('Login with animated form and logout successfully @c2', async ({ loginPage, dashboardPage }) => {
    const { email, password } = USERS.sequence(1);

    await loginPage.navigateTo(CHALLENGES.c2);
    await loginPage.login(email, password, { timeout: 10000 });

    await expect(dashboardPage.dashboard).toBeVisible();
    await expect(dashboardPage.userEmail).toContainText(email);

    await dashboardPage.openAccountMenu();
    await expect(dashboardPage.accountMenu).toBeVisible();
    await dashboardPage.logoutOption.click();

    await expect(loginPage.loginForm).toBeVisible();
  });
});
