import { test, expect } from '../fixtures';

// HU-LOGIN-01 · RF01-EP-01: Acceso al formulario de registro
test.describe('RF01-EP-01 · Acceso al formulario de registro', () => {

  test('RF01-TC-01.1 · El enlace de registro está visible en el inicio de sesión', async ({ loginPage }) => {
    await loginPage.open();

    await expect(loginPage.registerLink).toBeVisible();
  });

  test('RF01-TC-01.2 · El formulario de registro muestra los campos obligatorios', async ({ page, loginPage, registerPage }) => {
    await loginPage.open();
    await loginPage.navigateToRegistration();

    await expect(page).toHaveURL(/\/auth\/register/);
    for (const campo of ['first-name', 'last-name', 'email', 'password']) {
      await expect(registerPage.field(campo)).toBeVisible();
    }
    await expect(registerPage.submitButton).toBeVisible();
  });

});
