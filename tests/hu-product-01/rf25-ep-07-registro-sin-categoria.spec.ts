import { test, expect } from '../fixtures';
import { iniciarSesion, nombreQa, productoPorNombre } from '../support/admin';

// HU-25 · RF25-EP-07: Registro sin categoría
// Caso de Jira: RF25-TC-07. Criterios: CA-25.2.
test.describe('RF25-EP-07 · Registro sin categoría', () => {

  test('RF25-TC-07 · Registro sin categoría', async ({ request, loginPage, productPage, qaData }) => {
    const nombre = nombreQa('Taladro QA Sin Categoria 01');
    await iniciarSesion(loginPage);
    await productPage.openCreateForm();
    await productPage.fillForm({ name: nombre, price: '12.50' });
    const resp = await productPage.submitForm();

    await qaData.vigilarProductoCreado(resp);
    expect(resp).toBeNull();
    await expect(productPage.category).toHaveValue('');
    expect(await productoPorNombre(request, nombre)).toHaveLength(0);
  });

});
