import { test, expect } from '../fixtures';

// HU-HOME-01 · RF01-EP-03: Elementos de navegación visibles
// Caso de Jira: RF01-TC-03 (prioridad Alta, tipo Navegación). Criterios: CA-01.3.
test.describe('RF01-EP-03 · Elementos de navegación visibles', () => {

  test('RF01-TC-03 · Elementos de navegación visibles', async ({ page, homePage }) => {
    await homePage.openCatalog();

    for (const item of [homePage.navHome, homePage.navCategories, homePage.navContact, homePage.navSignIn, homePage.searchQuery]) {
      await expect(item).toBeVisible();
    }
    await homePage.navigateToSignIn();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

});
