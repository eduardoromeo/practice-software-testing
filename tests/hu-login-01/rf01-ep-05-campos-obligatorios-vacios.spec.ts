import { test, expect } from '../fixtures';
import { nuevoUsuario } from '../support/registro';

// HU-LOGIN-01 · RF01-EP-05: Campos obligatorios vacíos
test.describe('RF01-EP-05 · Campos obligatorios vacíos', () => {

  test('RF01-TC-05.1 · Formulario completamente vacío', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.submit();

    await expect(page).toHaveURL(/\/auth\/register/);
    await expect(registerPage.fieldError('first-name')).toBeVisible();
    await expect(registerPage.fieldError('last-name')).toBeVisible();
    await expect(registerPage.fieldError('email')).toBeVisible();
    await expect(registerPage.fieldError('password')).toBeVisible();
  });

  test('RF01-TC-05.2 · Un solo campo obligatorio vacío (correo)', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fill(nuevoUsuario({ email: '' }));
    await registerPage.submit();

    await expect(registerPage.fieldError('email')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/register/);
  });

});
