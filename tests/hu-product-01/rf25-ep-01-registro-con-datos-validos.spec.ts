import { test, expect } from '../fixtures';
import {
  Limpieza, iniciarSesion, nombreQa, productoDeApi, productoPorNombre,
} from '../support/admin';

// HU-25 · RF25-EP-01: Registro con datos válidos
// Caso de Jira: RF25-TC-01. Criterios: CA-25.1.
test.describe('RF25-EP-01 · Registro con datos válidos', () => {

  test('RF25-TC-01 · Registro con datos válidos', async ({ request, loginPage, productPage }) => {
    // Preparación: crear datos QA identificables para aislar este escenario de otros registros.
    const lim = new Limpieza(request);
    try {
    const cat1 = await lim.categoria(nombreQa('Herramientas QA 001'));
    const nombre = nombreQa('Taladro QA Nuevo 01');
    // Acceso: iniciar la sesión con el rol requerido para comprobar los permisos y la interfaz.
    await iniciarSesion(loginPage);
    // Navegación: abrir la pantalla funcional que se evaluará en este caso.
    await productPage.openCreateForm();
    // Ejecución: realizar la operación o introducir los datos que activan el escenario.
    await productPage.fillForm({ name: nombre, price: '12.50', categoryId: cat1.id });
    const resp = await productPage.submitForm();
    const creadoPorUI = resp?.status() === 201 ? await resp.json() : null;

    // Registrar únicamente el ID devuelto por esta creación.
    if (creadoPorUI?.id) {
      lim.vigilarProducto(creadoPorUI.id);
    } else {
      throw new Error('No se obtuvo el ID del producto creado');
    }
    // Verificación: contrastar el resultado observado con el criterio de aceptación del caso.
    expect(resp?.status()).toBe(201);
    const creados = await productoPorNombre(request, nombre);
    expect(creados).toHaveLength(1);
    const { body } = await productoDeApi(request, creados[0].id);
    expect(Number(body.price)).toBe(12.5);
    expect(body.category.id).toBe(cat1.id);
    await productPage.openProductList();
    await productPage.searchProduct(nombre.substring(nombre.lastIndexOf('-') + 1));
    await expect(productPage.productRow(nombre)).toHaveCount(1);
    // Limpieza segura: eliminar únicamente los registros QA identificados durante esta prueba.
    } finally {
      await lim.todo();
    }
  });

});
