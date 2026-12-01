# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hu-product-01\rf25-ep-04-registro-de-producto-duplicado.spec.ts >> RF25-EP-04 · Registro de producto duplicado >> RF25-TC-04 · Registro de producto duplicado
- Location: tests\hu-product-01\rf25-ep-04-registro-de-producto-duplicado.spec.ts:11:3

# Error details

```
Error: unicidad de nombre

expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 2
```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - generic [ref=f2e3]:
    - text: View the
    - link "Documentation" [ref=f2e4] [cursor=pointer]:
      - /url: https://testsmith-io.github.io/practice-software-testing/#/
    - text: for this application.
  - generic [ref=f2e5]:
    - generic [ref=f2e7]:
      - generic [ref=f2e8]: Practice Black Box Testing & Bug Hunting
      - button "Testing Guide" [ref=f2e9] [cursor=pointer]
    - navigation [ref=f2e10]:
      - generic [ref=f2e11]:
        - link "Practice Software Testing - Toolshop" [ref=f2e12] [cursor=pointer]:
          - /url: /
        - generic [ref=f2e31]:
          - menubar "Main menu" [ref=f2e32]:
            - menuitem [ref=f2e33]:
              - link "Home" [ref=f2e34] [cursor=pointer]:
                - /url: /
            - menuitem [ref=f2e35]:
              - button "Categories" [ref=f2e36] [cursor=pointer]
            - menuitem [ref=f2e37]:
              - link "Contact" [ref=f2e38] [cursor=pointer]:
                - /url: /contact
            - menuitem [ref=f2e39]:
              - button "John Doe" [ref=f2e40] [cursor=pointer]
          - button "Select language" [ref=f2e42] [cursor=pointer]: EN
  - generic [ref=f2e49]:
    - heading "Add Product" [level=2] [ref=f2e51]
    - generic [ref=f2e52]:
      - generic [ref=f2e53]:
        - generic [ref=f2e54]:
          - generic [ref=f2e55]: Name
          - textbox "Name" [ref=f2e57]
        - generic [ref=f2e58]:
          - generic [ref=f2e59]: Description
          - textbox "Description" [ref=f2e61]
        - generic [ref=f2e62]:
          - generic [ref=f2e63]: Stock
          - textbox "Stock" [ref=f2e65]
          - alert [ref=f2e66]:
            - generic [ref=f2e67]: Quantity is required
        - generic [ref=f2e68]:
          - generic [ref=f2e69]: Price
          - textbox "Price" [ref=f2e71]
        - generic [ref=f2e72]:
          - generic [ref=f2e73]: Location offer
          - checkbox "Location offer" [ref=f2e75]
        - generic [ref=f2e76]:
          - generic [ref=f2e77]: Item for rent
          - checkbox "Item for rent" [ref=f2e79]
        - generic [ref=f2e80]:
          - generic [ref=f2e81]: CO₂ Rating
          - generic [ref=f2e82]:
            - combobox "CO₂ Rating" [ref=f2e83]:
              - option "None" [selected]
              - option "A - Most environmentally friendly"
              - option "B - Low environmental impact"
              - option "C - Moderate environmental impact"
              - option "D - Higher environmental impact"
              - option "E - High environmental impact"
            - text: Products with rating A or B automatically display the ECO badge
        - generic [ref=f2e84]:
          - generic [ref=f2e85]: Brand
          - combobox "Brand" [ref=f2e87]:
            - option [selected]
            - option "ForgeFlex Tools"
            - option "MightyCraft Hardware"
        - generic [ref=f2e88]:
          - generic [ref=f2e89]: Category
          - combobox "Category" [ref=f2e91]:
            - option [selected]
            - option "Hand Tools"
            - option "Power Tools"
            - option "Other"
            - option "Hammer"
            - option "Hand Saw"
            - option "Wrench"
            - option "Screwdriver"
            - option "Pliers"
            - option "Chisels"
            - option "Measures"
            - option "Grinder"
            - option "Sander"
            - option "Saw"
            - option "Drill"
            - option "Tool Belts"
            - option "Storage Solutions"
            - option "Workbench"
            - option "Safety Gear"
            - option "Fasteners"
            - option "Herramientas QA 001 1795869984128-opyp40"
            - option "Herramientas QA 001 1795870279866-hqx5me"
            - option "Herramientas QA 001 1795870280103-sokpix"
            - option "Herramientas QA 001 1795870281677-9u3knh"
        - generic [ref=f2e92]:
          - generic [ref=f2e93]: Image
          - combobox "Image" [ref=f2e95]:
            - option [selected]
            - option "Combination pliers"
            - option "Pliers"
            - option "Bolt cutters"
            - option "Long nose pliers"
            - option "Slip joint pliers"
            - option "Claw Hammer"
            - option "Hammer"
            - option "Claw Hammer"
            - option "Hammer"
            - option "Hammer"
            - option "Claw Hammer"
            - option "Hammer"
            - option "Wood Saw"
            - option "Adjustable wrench"
            - option "Wrench"
            - option "Open-end spanners (Set)"
            - option "Phillips Screwdriver"
            - option "Screwdriver"
            - option "Sheet sander"
            - option "Belt sander"
            - option "Saw"
            - option "Random orbit sander"
            - option "Cordless Drill"
            - option "Cordless Drill"
            - option "Cordless Drill 18V"
            - option "Cordless Drill"
            - option "Crane"
            - option "Excavator"
            - option "Bulldozer"
            - option "Chisel"
            - option "Chisel"
            - option "Chisel"
            - option "Tape Measure 7.5m"
            - option "Measuring Tape"
            - option "Tape Measure 5m"
            - option "Square Ruler"
            - option "Safety Goggles"
            - option "Safety Helmet Face Shield"
            - option "Protective Gloves"
            - option "Super-thin Protection Gloves"
            - option "Construction Helmet"
            - option "Screws"
            - option "Nuts and bolts"
            - option "Cross-head screws"
            - option "Flat-Head Wood Screws"
            - option "M4 Nuts"
            - option "Washers"
            - option "Ear Protection"
            - option "Drawer Tool Cabinet"
            - option "Tool Cabinet"
            - option "Workbench with Drawers"
            - option "Wooden Workbench"
            - option "Leather toolbelt"
      - figure "Photo by Helinton Fantin on Unsplash." [ref=f2e97]:
        - img "Combination pliers" [ref=f2e99]
        - generic [ref=f2e100]:
          - text: Photo by
          - link "Helinton Fantin" [ref=f2e101] [cursor=pointer]:
            - /url: https://unsplash.com/@fantin
          - text: "on"
          - link "Unsplash" [ref=f2e102] [cursor=pointer]:
            - /url: https://unsplash.com/photos/W8BNwvOvW4M
          - text: .
    - generic [ref=f2e104]:
      - button "Save" [active] [ref=f2e105] [cursor=pointer]
      - link "Back" [ref=f2e106] [cursor=pointer]:
        - /url: /admin/products
      - alert [ref=f2e107]: Product saved!
  - contentinfo [ref=f2e109]:
    - generic [ref=f2e110]:
      - text: This is a DEMO application (
      - link "GitHub repo" [ref=f2e111] [cursor=pointer]:
        - /url: https://github.com/testsmith-io/practice-software-testing
      - text: ), used for software testing training purpose. |
      - link "Privacy Policy" [ref=f2e112] [cursor=pointer]:
        - /url: /privacy
      - text: "| Banner photo by"
      - link "Barn Images" [ref=f2e113] [cursor=pointer]:
        - /url: https://unsplash.com/@barnimages
      - text: "on"
      - link "Unsplash" [ref=f2e114] [cursor=pointer]:
        - /url: https://unsplash.com/photos/t5YUoHW6zRo
      - text: .
    - generic [ref=f2e115]: v6.0.0 | Built 2026-07-05 | Angular 20.0.5
  - button "Open chat" [ref=f2e117] [cursor=pointer]
  - button "Show live shop activity" [ref=f2e121] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import {
  3  |   Limpieza, abrirAltaProducto, anotar, guardarProducto, iniciarSesion, llenarProducto, nombreQa,
  4  |   productoPorNombre, uniq,
  5  | } from '../support/admin';
  6  | 
  7  | // HU-25 · RF25-EP-04: Registro de producto duplicado
  8  | // Caso de Jira: RF25-TC-04. Criterios: CA-25.1, CA-25.2.
  9  | test.describe('RF25-EP-04 · Registro de producto duplicado', () => {
  10 | 
  11 |   test('RF25-TC-04 · Registro de producto duplicado', async ({ page, request, context }) => {
  12 |     // Preparación: crear datos QA identificables para aislar este escenario de otros registros.
  13 |     const lim = new Limpieza(request);
  14 |     try {
  15 |     anotar(test.info(), 'Regla pendiente (campo único: nombre o SKU): se documenta el comportamiento actual con el mismo nombre.');
  16 |     const cat1 = await lim.categoria(nombreQa('Herramientas QA 001'));
  17 |     const p1 = await lim.producto(`Taladro QA ${uniq()}`, cat1.id);
  18 |     // Acceso: iniciar la sesión con el rol requerido para comprobar los permisos y la interfaz.
  19 |     await iniciarSesion(page);
  20 |     // Navegación: abrir la pantalla funcional que se evaluará en este caso.
  21 |     await abrirAltaProducto(page);
  22 |     // Ejecución: realizar la operación o introducir los datos que activan el escenario.
  23 |     await llenarProducto(page, { name: p1.name, price: '12.50', categoryId: cat1.id }, true);
  24 |     const resp = await guardarProducto(page);
  25 |     // Limpiar exclusivamente el ID creado por esta petici?n.
  26 |     if (resp?.status() === 201) {
  27 |       const creadoQA = await resp.json();
  28 |       if (!creadoQA?.id) throw new Error('Creaci?n sin ID para limpieza');
  29 |       lim.vigilarProducto(creadoQA.id);
  30 |     }
  31 |     // Verificación: contrastar el resultado observado con el criterio de aceptación del caso.
  32 |     expect(resp?.status()).toBeLessThan(500);
  33 |     const total = (await productoPorNombre(request, p1.name)).length;
  34 |     test.info().annotations.push({ type: 'comportamiento actual', description: `${total} producto(s) con el nombre «${p1.name}»` });
> 35 |     expect(total, 'unicidad de nombre').toBe(1);
     |                                         ^ Error: unicidad de nombre
  36 |     // Limpieza segura: eliminar únicamente los registros QA identificados durante esta prueba.
  37 |     } finally {
  38 |       await lim.todo();
  39 |     }
  40 |   });
  41 | 
  42 | });
  43 | 
```