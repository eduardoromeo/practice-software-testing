# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hu-product-01\rf25-ep-01-registro-con-datos-validos.spec.ts >> RF25-EP-01 · Registro con datos válidos >> RF25-TC-01 · Registro con datos válidos
- Location: tests\hu-product-01\rf25-ep-01-registro-con-datos-validos.spec.ts:11:3

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('tbody tr').filter({ hasText: 'Taladro QA Nuevo 01 1795870318209-h8i8jf' })
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('tbody tr').filter({ hasText: 'Taladro QA Nuevo 01 1795870318209-h8i8jf' }) with timeout 5000ms
  - waiting for locator('tbody tr').filter({ hasText: 'Taladro QA Nuevo 01 1795870318209-h8i8jf' })
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - text: View the
    - link "Documentation" [ref=f3e4] [cursor=pointer]:
      - /url: https://testsmith-io.github.io/practice-software-testing/#/
    - text: for this application.
  - generic [ref=f3e5]:
    - generic [ref=f3e7]:
      - generic [ref=f3e8]: Practice Black Box Testing & Bug Hunting
      - button "Testing Guide" [ref=f3e9] [cursor=pointer]
    - navigation [ref=f3e10]:
      - generic [ref=f3e11]:
        - link "Practice Software Testing - Toolshop" [ref=f3e12] [cursor=pointer]:
          - /url: /
        - generic [ref=f3e31]:
          - menubar "Main menu" [ref=f3e32]:
            - menuitem [ref=f3e33]:
              - link "Home" [ref=f3e34] [cursor=pointer]:
                - /url: /
            - menuitem [ref=f3e35]:
              - button "Categories" [ref=f3e36] [cursor=pointer]
            - menuitem [ref=f3e37]:
              - link "Contact" [ref=f3e38] [cursor=pointer]:
                - /url: /contact
            - menuitem [ref=f3e39]:
              - button "John Doe" [ref=f3e40] [cursor=pointer]
          - button "Select language" [ref=f3e42] [cursor=pointer]: EN
  - generic [ref=f3e47]:
    - heading "Products" [level=1] [ref=f3e48]
    - generic [ref=f3e50]:
      - link "Add Product" [ref=f3e51] [cursor=pointer]:
        - /url: /admin/products/add
      - textbox [ref=f3e52]: Taladro QA Nuevo 01 1795870318209-h8i8jf
      - button "Search" [active] [ref=f3e53] [cursor=pointer]
      - button "Reset" [ref=f3e54] [cursor=pointer]
    - table [ref=f3e55]:
      - rowgroup [ref=f3e56]:
        - row [ref=f3e57]:
          - columnheader "Id" [ref=f3e58]
          - columnheader "Name" [ref=f3e59]
          - columnheader "Stock" [ref=f3e60]
          - columnheader "Price" [ref=f3e61]
          - columnheader [ref=f3e62]
      - rowgroup
  - contentinfo [ref=f3e64]:
    - generic [ref=f3e65]:
      - text: This is a DEMO application (
      - link "GitHub repo" [ref=f3e66] [cursor=pointer]:
        - /url: https://github.com/testsmith-io/practice-software-testing
      - text: ), used for software testing training purpose. |
      - link "Privacy Policy" [ref=f3e67] [cursor=pointer]:
        - /url: /privacy
      - text: "| Banner photo by"
      - link "Barn Images" [ref=f3e68] [cursor=pointer]:
        - /url: https://unsplash.com/@barnimages
      - text: "on"
      - link "Unsplash" [ref=f3e69] [cursor=pointer]:
        - /url: https://unsplash.com/photos/t5YUoHW6zRo
      - text: .
    - generic [ref=f3e70]: v6.0.0 | Built 2026-07-05 | Angular 20.0.5
  - button "Open chat" [ref=f3e72] [cursor=pointer]
  - button "Show live shop activity" [ref=f3e76] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import {
  3  |   Limpieza, abrirAltaProducto, buscarProducto, filaProducto, guardarProducto, iniciarSesion, irAProductos,
  4  |   llenarProducto, nombreQa, productoDeApi, productoPorNombre,
  5  | } from '../support/admin';
  6  | 
  7  | // HU-25 · RF25-EP-01: Registro con datos válidos
  8  | // Caso de Jira: RF25-TC-01. Criterios: CA-25.1.
  9  | test.describe('RF25-EP-01 · Registro con datos válidos', () => {
  10 | 
  11 |   test('RF25-TC-01 · Registro con datos válidos', async ({ page, request, context }) => {
  12 |     // Preparación: crear datos QA identificables para aislar este escenario de otros registros.
  13 |     const lim = new Limpieza(request);
  14 |     try {
  15 |     const cat1 = await lim.categoria(nombreQa('Herramientas QA 001'));
  16 |     const nombre = nombreQa('Taladro QA Nuevo 01');
  17 |     // Acceso: iniciar la sesión con el rol requerido para comprobar los permisos y la interfaz.
  18 |     await iniciarSesion(page);
  19 |     // Navegación: abrir la pantalla funcional que se evaluará en este caso.
  20 |     await abrirAltaProducto(page);
  21 |     // Ejecución: realizar la operación o introducir los datos que activan el escenario.
  22 |     await llenarProducto(page, { name: nombre, price: '12.50', categoryId: cat1.id }, true);
  23 |     const resp = await guardarProducto(page);
  24 |     const creadoPorUI = resp?.status() === 201 ? await resp.json() : null;
  25 | 
  26 |     // Registrar únicamente el ID devuelto por esta creación.
  27 |     if (creadoPorUI?.id) {
  28 |       lim.vigilarProducto(creadoPorUI.id);
  29 |     } else {
  30 |       throw new Error('No se obtuvo el ID del producto creado');
  31 |     }
  32 |     // Verificación: contrastar el resultado observado con el criterio de aceptación del caso.
  33 |     expect(resp?.status()).toBe(201);
  34 |     const creados = await productoPorNombre(request, nombre);
  35 |     expect(creados).toHaveLength(1);
  36 |     const { body } = await productoDeApi(request, creados[0].id);
  37 |     expect(Number(body.price)).toBe(12.5);
  38 |     expect(body.category.id).toBe(cat1.id);
  39 |     await irAProductos(page);
  40 |     await buscarProducto(page, nombre);
> 41 |     await expect(filaProducto(page, nombre)).toHaveCount(1);
     |                                              ^ Error: expect(locator).toHaveCount(expected) failed
  42 |     // Limpieza segura: eliminar únicamente los registros QA identificados durante esta prueba.
  43 |     } finally {
  44 |       await lim.todo();
  45 |     }
  46 |   });
  47 | 
  48 | });
  49 | 
```