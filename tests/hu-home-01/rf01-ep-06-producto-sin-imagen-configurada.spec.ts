import { test, expect } from '../fixtures';
import { productosDeApi } from '../support/home';

// HU-HOME-01 · RF01-EP-06: Producto sin imagen configurada
// Caso de Jira: RF01-TC-06 (prioridad Media, tipo Límite). Criterios: CA-01.2.
test.describe('RF01-EP-06 · Producto sin imagen configurada', () => {

  test('RF01-TC-06 · Producto sin imagen configurada', async ({ page, request, homePage }) => {
    const [p] = (await productosDeApi(request)).data;
    // Se bloquea la imagen del producto para simular que no tiene imagen configurada.
    await page.route(`**/assets/img/products/${p.product_image?.file_name}`, (route) => route.abort());

    await homePage.openCatalog();

    await expect(homePage.productName(p.id)).toContainText(p.name);
    await expect(homePage.productPrice(p.id)).toContainText(p.price.toFixed(2));
    const sinDesborde = await homePage.hasNoHorizontalOverflow();
    expect(sinDesborde).toBeTruthy();
  });

});
