import { test, expect } from '../fixtures';

// HU-HOME-01 · RF01-EP-01: Carga de la página principal
// Caso de Jira: RF01-TC-01 (prioridad Alta, tipo Positivo). Criterios: CA-01.1.
test.describe('RF01-EP-01 · Carga de la página principal', () => {

  test('RF01-TC-01 · Carga de la página principal', async ({ homePage }) => {
    await homePage.openCatalog();

    expect((await homePage.visibleProductNames()).length).toBeGreaterThan(0);
    await expect(homePage.body).not.toContainText(/server error|exception|stack trace|sqlstate/i);
  });

});
