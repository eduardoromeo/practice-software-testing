import { test, expect } from '../fixtures';
import { productosDeApi } from '../support/home';

// HU-HOME-01 · RF01-EP-02: Datos básicos en las tarjetas
// Caso de Jira: RF01-TC-02 (prioridad Alta, tipo Consistencia). Criterios: CA-01.2.
test.describe('RF01-EP-02 · Datos básicos en las tarjetas', () => {

  test('RF01-TC-02 · Datos básicos en las tarjetas', async ({ request, homePage }) => {
    const [p1] = (await productosDeApi(request)).data;
    await homePage.openCatalog();

    await expect(homePage.productName(p1.id)).toContainText(p1.name);
    await expect(homePage.productPrice(p1.id)).toContainText(p1.price.toFixed(2));
    await expect(homePage.productImage(p1.id)).toHaveAttribute('alt', p1.name);
    await expect(homePage.productImage(p1.id)).toBeVisible();
  });

});
