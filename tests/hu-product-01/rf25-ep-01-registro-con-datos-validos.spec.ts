import { test, expect } from '../fixtures';
import {
  iniciarSesion, nombreQa, productoDeApi, productoPorNombre,
} from '../support/admin';

// HU-25 · RF25-EP-01: Registro con datos válidos
// Caso de Jira: RF25-TC-01. Criterios: CA-25.1.
test.describe('RF25-EP-01 · Registro con datos válidos', () => {

  test('RF25-TC-01 · Registro con datos válidos', async ({ request, loginPage, productPage, qaData }) => {
    const cat1 = await qaData.categoria(nombreQa('Herramientas QA 001'));
    const nombre = nombreQa('Taladro QA Nuevo 01');
    await iniciarSesion(loginPage);
    await productPage.openCreateForm();
    await productPage.fillForm({ name: nombre, price: '12.50', categoryId: cat1.id });
    const resp = await productPage.submitForm();

    if (!resp) {
      throw new Error('Product creation did not receive an API response');
    }
    await qaData.vigilarProductoCreado(resp);
    expect(resp.status()).toBe(201);
    const creados = await productoPorNombre(request, nombre);
    expect(creados).toHaveLength(1);
    const { body } = await productoDeApi(request, creados[0].id);
    expect(Number(body.price)).toBe(12.5);
    expect(body.category.id).toBe(cat1.id);
    await productPage.openProductList();
    await productPage.searchProduct(nombre.substring(nombre.lastIndexOf('-') + 1));
    await expect(productPage.productRow(nombre)).toHaveCount(1);
  });

});
