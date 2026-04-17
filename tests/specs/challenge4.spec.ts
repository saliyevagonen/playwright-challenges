import { expect, test } from '@fixturesetup';
import { CHALLENGES, USERS } from '@testdata/testData';

test.describe('Challenge 4 - Application State', () => {
  test('Login and logout @c4', async ({ loginPage, dashboardPage }) => {
    const { email, password } = USERS.default;

    await loginPage.navigateTo(CHALLENGES.c4);
    await loginPage.waitForAppReady();
    await loginPage.login(email, password);

    await expect(dashboardPage.userProfile).toBeVisible();
    await expect(dashboardPage.userEmail).toContainText(email);

    await dashboardPage.logoutViaProfile();
    await expect(loginPage.loginForm).toBeVisible();
  });
});
