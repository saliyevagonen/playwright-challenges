import { expect, test } from '@fixturesetup';
import { CHALLENGES, USERS } from '@testdata/testData';

test.describe('Challenge 1 - Multiple Login Tests', () => {
  test('Login multiple times successfully @c1', async ({ loginPage }) => {
    await loginPage.navigateTo(CHALLENGES.c1);

    for (let i = 1; i <= 3; i++) {
      const { email, password } = USERS.sequence(i);

      await loginPage.login(email, password);

      await expect(loginPage.successMessage).toBeVisible();
      await expect(loginPage.successMessage).toContainText('Successfully submitted!');
      await expect(loginPage.successMessage).toContainText(`Email: ${email}`);
      await expect(loginPage.successMessage).toContainText(`Password: ${password}`);

      if (i < 3) {
        await expect(loginPage.successMessage).toBeHidden();
      }
    }
  });
});
