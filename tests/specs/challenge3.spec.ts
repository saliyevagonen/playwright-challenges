import { expect, test } from '@fixturesetup';
import { CHALLENGES, USERS } from '@testdata/testData';

test.describe('Challenge 3 - Forgot Password Flow', () => {
  test('Forgot password flow @c3', async ({ loginPage, forgotPasswordPage }) => {
    const { email } = USERS.default;

    await loginPage.navigateTo(CHALLENGES.c3);
    await loginPage.forgotPasswordButton.click();

    await forgotPasswordPage.submitReset(email);

    await expect(forgotPasswordPage.successHeading).toBeVisible();
    await expect(forgotPasswordPage.mainContent).toContainText('Password reset link sent!');
    await expect(forgotPasswordPage.mainContent).toContainText(email);
  });
});
