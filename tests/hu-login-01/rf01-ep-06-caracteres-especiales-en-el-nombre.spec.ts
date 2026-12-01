import { test, expect } from '../fixtures';
import { nuevoUsuario } from '../support/registro';

// HU-LOGIN-01 · RF01-EP-06: Caracteres especiales en el nombre
test.describe('RF01-EP-06 · Caracteres especiales en el nombre', () => {

  test('RF01-TC-06.1 · Símbolos especiales en el nombre (respuesta controlada, sin errores técnicos)', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.fill(nuevoUsuario({ firstName: '@#$%&*', lastName: '<b>!?</b>' }));
    await registerPage.submit();

    // Resultado válido: se acepta (redirige al login) o se rechaza con un mensaje visible.
    await expect(
      registerPage.specialCharacterOutcome.first(),
    ).toBeVisible();
    await expect(registerPage.body).not.toContainText(/exception|stack trace|sqlstate|server error/i);
  });

  test('RF01-TC-06.2 · Nombre con tilde y letra ñ conserva sus caracteres', async ({ page, loginPage, registerPage }) => {
    const u2 = nuevoUsuario({ firstName: 'José', lastName: 'Muñoz' });
    await registerPage.open();
    await registerPage.fill(u2);
    await registerPage.submit();
    await expect(page).toHaveURL(/\/auth\/login/);

    await loginPage.signIn({ email: u2.email, password: u2.password });

    await expect(loginPage.navMenu).toContainText('José Muñoz');
  });

});
