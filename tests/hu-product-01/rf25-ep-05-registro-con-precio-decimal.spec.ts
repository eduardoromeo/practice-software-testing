import { test, expect } from '../fixtures';
import {
  iniciarSesion, nombreQa, productoDeApi,
  productoPorNombre,
} from '../support/admin';

// HU-25 · RF25-EP-05: Registro con precio decimal
// Caso de Jira: RF25-TC-05. Criterios: CA-25.1.
test.describe('RF25-EP-05 · Registro con precio decimal', () => {

  test('RF25-TC-05 · Registro con precio decimal', async ({ request, loginPage, productPage, qaData }) => {
    const cat1 = await qaData.categoria(nombreQa('Herramientas QA 001'));
    const nombre = nombreQa('Taladro QA Decimal 01');
    await iniciarSesion(loginPage);
    await productPage.openCreateForm();
    await productPage.fillForm({ name: nombre, price: '12.50', categoryId: cat1.id });
    const resp = await productPage.submitForm();

    if (!resp) {
      throw new Error('Product creation did not receive an API response');
    }
    await qaData.vigilarProductoCreado(resp);
    expect(resp.status()).toBe(201);
    const [creado] = await productoPorNombre(request, nombre);
    expect(Number(creado.price)).toBe(12.5);
    const { body } = await productoDeApi(request, creado.id);
    expect(Number(body.price)).toBe(12.5);
    await productPage.openProduct(creado.id);
    await expect(productPage.unitPrice).toContainText('12.50');
  });

});
