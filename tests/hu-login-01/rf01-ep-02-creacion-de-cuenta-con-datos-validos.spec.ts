import { test, expect } from '../fixtures';
import { nuevoUsuario } from '../support/registro';

// HU-LOGIN-01 · RF01-EP-02: Creación de cuenta con datos válidos
test.describe('RF01-EP-02 · Creación de cuenta con datos válidos', () => {

  test('RF01-TC-02.1 · Crear la cuenta con todos los datos válidos', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fill(nuevoUsuario());
    await registerPage.submit();

    await expect(registerPage.error).toHaveCount(0);
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('RF01-TC-02.2 · Confirmación tras el registro (redirige al inicio de sesión)', async ({ page, loginPage, registerPage }) => {
    await registerPage.open();
    await registerPage.fill(nuevoUsuario());
    await registerPage.submit();

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.form).toBeVisible();
  });

});
