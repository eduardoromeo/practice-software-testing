import { test, expect } from '../fixtures';
import { productosDeApi } from '../support/home';

// HU-HOME-01 · RF01-EP-05: Catálogo en distintos navegadores
// Caso de Jira: RF01-TC-05 (prioridad Alta, tipo Equivalencia). Criterios: CA-01.1, CA-01.2.
test.describe('RF01-EP-05 · Catálogo en distintos navegadores', () => {

  test('RF01-TC-05 · Catálogo en distintos navegadores', async ({ request, homePage }) => {
    // El equivalente entre navegadores se logra ejecutando este test en los proyectos
    // chromium, firefox y webkit definidos en playwright.config.ts.
    const api = await productosDeApi(request);
    await homePage.openCatalog();

    expect(await homePage.visibleProductNames()).toEqual(api.data.map((p) => p.name));
    await expect(homePage.sort).toBeVisible();
    await expect(homePage.searchQuery).toBeVisible();
  });

});
