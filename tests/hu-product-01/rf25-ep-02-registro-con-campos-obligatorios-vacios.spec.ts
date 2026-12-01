import { test, expect } from '../fixtures';
import {
  iniciarSesion, nombreQa, productosPorCategoria,
} from '../support/admin';

// HU-25 · RF25-EP-02: Registro con campos obligatorios vacíos
// Caso de Jira: RF25-TC-02. Criterios: CA-25.2.
test.describe('RF25-EP-02 · Registro con campos obligatorios vacíos', () => {

  test('RF25-TC-02 · Registro con campos obligatorios vacíos', async ({ request, loginPage, productPage, qaData }) => {
    const cat1 = await qaData.categoria(nombreQa('Herramientas QA 001'));
    const productsBefore = await productosPorCategoria(request, cat1.id);
    await iniciarSesion(loginPage);
    await productPage.openCreateForm();
    await productPage.fillForm({ name: '', price: '12.50', categoryId: cat1.id });
    const resp = await productPage.submitForm();

    await qaData.vigilarProductoCreado(resp);
    await expect(productPage.requiredNameError).toBeVisible();
    expect(resp).toBeNull();
    const productsAfter = await productosPorCategoria(request, cat1.id);
    expect(productsAfter.map(product => product.id)).toEqual(productsBefore.map(product => product.id));
  });

});
