import { test, expect } from '../fixtures';
import {
  iniciarSesion, nombreQa, productoPorNombre,
} from '../support/admin';

// HU-25 · RF25-EP-03: Registro con precio inválido
// Caso de Jira: RF25-TC-03. Criterios: CA-25.3.
test.describe('RF25-EP-03 · Registro con precio inválido', () => {
  for (const { label, price } of [
    { label: 'precio negativo', price: '-5' },
    { label: 'precio no numérico', price: 'abc' },
  ]) {
    test(`RF25-TC-03 · Rechaza ${label}`, async ({ request, loginPage, productPage, qaData }) => {
      const cat1 = await qaData.categoria(nombreQa('Herramientas QA 001'));
      const nombre = nombreQa(`Taladro QA ${label}`);
      await iniciarSesion(loginPage);
      await productPage.openCreateForm();
      await productPage.fillForm({ name: nombre, price, categoryId: cat1.id });
      const resp = await productPage.submitForm();

      if (!resp) {
        throw new Error(`Price "${price}" did not receive an API response`);
      }
      await qaData.vigilarProductoCreado(resp);
      expect.soft(resp.status(), `precio «${price}»`).toBe(422);
      expect(await productoPorNombre(request, nombre)).toHaveLength(0);
    });
  }

});
