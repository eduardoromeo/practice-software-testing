import { test, expect } from '../fixtures';
import { nuevoUsuario } from '../support/registro';

// HU-LOGIN-01 · RF01-EP-03: Acceso con la cuenta creada
test.describe('RF01-EP-03 · Acceso con la cuenta creada', () => {

  test('RF01-TC-03.1 · Acceso con el correo y la contraseña de la cuenta creada', async ({ page, loginPage, registerPage }) => {
    const u2 = nuevoUsuario();
    await registerPage.open();
    await registerPage.fill(u2);
    await registerPage.submit();
    await expect(page).toHaveURL(/\/auth\/login/);

    await loginPage.signIn({ email: u2.email, password: u2.password });

    await expect(page).toHaveURL(/\/account/);
    await expect(loginPage.pageTitle).toContainText('My account');
  });

  test('RF01-TC-03.2 · La cuenta muestra los datos del usuario registrado', async ({ page, loginPage, registerPage }) => {
    const u2 = nuevoUsuario({ firstName: 'Eduardo', lastName: 'Moreira' });
    await registerPage.open();
    await registerPage.fill(u2);
    await registerPage.submit();
    await expect(page).toHaveURL(/\/auth\/login/);

    await loginPage.signIn({ email: u2.email, password: u2.password });

    await expect(loginPage.navMenu).toContainText(`${u2.firstName} ${u2.lastName}`);
  });

});
