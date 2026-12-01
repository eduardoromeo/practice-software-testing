import { test, expect } from '../fixtures';

// HU-LOGIN-01 · RF01-EP-07: Navegación entre inicio de sesión y registro
test.describe('RF01-EP-07 · Navegación entre inicio de sesión y registro', () => {

  test('RF01-TC-07.1 · De inicio de sesión a registro', async ({ page, loginPage, registerPage }) => {
    await loginPage.open();
    await loginPage.navigateToRegistration();

    await expect(page).toHaveURL(/\/auth\/register/);
    await expect(registerPage.form).toBeVisible();
  });

  test('RF01-TC-07.2 · De registro a inicio de sesión (botón «atrás»)', async ({ page, loginPage, registerPage }) => {
    await loginPage.open();
    await loginPage.navigateToRegistration();
    await expect(registerPage.form).toBeVisible();

    await registerPage.goBack();

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.form).toBeVisible();
  });

});
