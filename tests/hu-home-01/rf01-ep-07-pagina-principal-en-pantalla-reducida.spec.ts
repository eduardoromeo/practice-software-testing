import { test, expect } from '../fixtures';

// HU-HOME-01 · RF01-EP-07: Página principal en pantalla reducida
// Caso de Jira: RF01-TC-07 (prioridad Media, tipo Robustez). Criterios: CA-01.3.
test.describe('RF01-EP-07 · Página principal en pantalla reducida', () => {

  test('RF01-TC-07 · Página principal en pantalla reducida', async ({ homePage }) => {
    await homePage.setViewportSize(375, 667);

    await homePage.openCatalog();

    const sinDesborde = await homePage.hasNoHorizontalOverflow();
    expect(sinDesborde).toBeTruthy();
    await expect(homePage.navbarToggler).toBeVisible();
    await homePage.navbarToggler.click();
    await expect(homePage.navHome).toBeVisible();
    await homePage.scrollDown();
    await expect(homePage.productNames.first()).toBeAttached();
  });

});
