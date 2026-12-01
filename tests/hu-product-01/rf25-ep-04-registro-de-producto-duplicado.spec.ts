import { test, expect } from '../fixtures';
import {
  iniciarSesion, productoPorNombre, uniq,
} from '../support/admin';

// HU-25 · RF25-EP-04: Registro de producto duplicado
// Caso de Jira: RF25-TC-04. Criterios: CA-25.1, CA-25.2.
test.describe('RF25-EP-04 · Registro de producto duplicado', () => {

  test('RF25-TC-04 · Rechaza registrar un nombre duplicado', async ({ request, loginPage, productPage, qaData }) => {
    const cat1 = await qaData.categoria(`Herramientas QA 001 ${uniq()}`);
    const p1 = await qaData.producto(`Taladro QA ${uniq()}`, cat1.id);
    await iniciarSesion(loginPage);
    await productPage.openCreateForm();
    await productPage.fillForm({ name: p1.name, price: '12.50', categoryId: cat1.id });
    const resp = await productPage.submitForm();

    if (!resp) {
      throw new Error('Duplicate product submission did not receive an API response');
    }
    await qaData.vigilarProductoCreado(resp);
    expect.soft(resp.status()).toBe(409);
    const total = (await productoPorNombre(request, p1.name)).length;
    expect(total, 'unicidad de nombre').toBe(1);
  });

});
