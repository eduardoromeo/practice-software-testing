import { test, expect } from '../fixtures';
import { nuevoUsuario, U1 } from '../support/registro';

// HU-LOGIN-01 · RF01-EP-04: Rechazo de un correo ya registrado
test.describe('RF01-EP-04 · Rechazo de un correo ya registrado', () => {

  test('RF01-TC-04.1 · Rechazo de un correo ya registrado', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fill(nuevoUsuario({ email: U1.email }));
    await registerPage.submit();

    await expect(registerPage.error).toContainText(/already|exist|duplicate/i);
    await expect(page).toHaveURL(/\/auth\/register/);
  });

  test('RF01-TC-04.2 · No se duplica la cuenta existente (U1 accede con su contraseña original)', async ({ page, loginPage, registerPage }) => {
    await registerPage.open();
    await registerPage.fill(nuevoUsuario({ email: U1.email, password: 'OtraClave456!' }));
    await registerPage.submit();
    await expect(registerPage.error).toBeVisible();

    await loginPage.open();
    await loginPage.signIn({ email: U1.email, password: U1.password });

    await expect(page).toHaveURL(/\/account/);
  });

});
