# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hu-login-01\rf01-ep-03-acceso-con-la-cuenta-creada.spec.ts >> RF01-EP-03 · Acceso con la cuenta creada >> RF01-TC-03.1 · Acceso con el correo y la contraseña de la cuenta creada
- Location: tests\hu-login-01\rf01-ep-03-acceso-con-la-cuenta-creada.spec.ts:7:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - text: View the
    - link "Documentation" [ref=f1e4]:
      - /url: https://testsmith-io.github.io/practice-software-testing/#/
    - text: for this application.
  - generic [ref=f1e5]:
    - generic [ref=f1e7]:
      - generic [ref=f1e8]: Practice Black Box Testing & Bug Hunting
      - button "Testing Guide" [ref=f1e9] [cursor=pointer]
    - navigation [ref=f1e10]:
      - generic [ref=f1e11]:
        - link "Practice Software Testing - Toolshop" [ref=f1e12]:
          - /url: /
        - generic [ref=f1e31]:
          - menubar "Main menu" [ref=f1e32]:
            - menuitem [ref=f1e33]:
              - link "Home" [ref=f1e34]:
                - /url: /
            - menuitem [ref=f1e35]:
              - button "Categories" [ref=f1e36] [cursor=pointer]
            - menuitem [ref=f1e37]:
              - link "Contact" [ref=f1e38]:
                - /url: /contact
            - menuitem [ref=f1e39]:
              - link "Sign in" [ref=f1e40]:
                - /url: /auth/login
          - button "Select language" [ref=f1e42] [cursor=pointer]: EN
  - generic [ref=f1e50]:
    - heading "Login" [level=3] [ref=f1e51]
    - generic [ref=f1e52]:
      - generic [ref=f1e53]:
        - generic [ref=f1e54]: Email address *
        - textbox "Email address *" [invalid] [ref=f1e55]:
          - /placeholder: Your email
      - generic [ref=f1e56]: Email is required
      - generic [ref=f1e58]:
        - generic [ref=f1e59]: Password *
        - generic [ref=f1e61]:
          - textbox "Password *" [invalid] [ref=f1e62]:
            - /placeholder: Your password
          - button [ref=f1e64] [cursor=pointer]
      - generic [ref=f1e68]: Password is required
      - button "Login" [ref=f1e71] [cursor=pointer]
    - paragraph [ref=f1e73]:
      - text: Not yet an account?
      - link "Register your account" [ref=f1e74]:
        - /url: /auth/register
      - link "Forgot your Password?" [ref=f1e75]:
        - /url: /auth/forgot-password
  - contentinfo [ref=f1e77]:
    - generic [ref=f1e78]:
      - text: This is a DEMO application (
      - link "GitHub repo" [ref=f1e79]:
        - /url: https://github.com/testsmith-io/practice-software-testing
      - text: ), used for software testing training purpose. |
      - link "Privacy Policy" [ref=f1e80]:
        - /url: /privacy
      - text: "| Banner photo by"
      - link "Barn Images" [ref=f1e81]:
        - /url: https://unsplash.com/@barnimages
      - text: "on"
      - link "Unsplash" [ref=f1e82]:
        - /url: https://unsplash.com/photos/t5YUoHW6zRo
      - text: .
    - generic [ref=f1e83]: v6.0.0 | Built 2026-07-05 | Angular 20.0.5
  - button "Open chat" [ref=f1e85] [cursor=pointer]
  - button "Show live shop activity" [ref=f1e89] [cursor=pointer]
```

# Test source

```ts
  1  | import type { Page } from '@playwright/test';
  2  | 
  3  | export interface UsuarioRegistro {
  4  |   firstName: string;
  5  |   lastName: string;
  6  |   email: string;
  7  |   password: string;
  8  | }
  9  | 
  10 | export const U1: UsuarioRegistro = {
  11 |   firstName: 'Customer',
  12 |   lastName: 'User',
  13 |   email: 'customer@practicesoftwaretesting.com',
  14 |   password: 'welcome01',
  15 | };
  16 | 
  17 | export function nuevoUsuario(overrides: Partial<UsuarioRegistro> = {}): UsuarioRegistro {
  18 |   const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  19 | 
  20 |   return {
  21 |     firstName: 'Test',
  22 |     lastName: 'Customer',
  23 |     email: `test-${id}@example.com`,
  24 |     password: `Test-${id}aA1!`,
  25 |     ...overrides,
  26 |   };
  27 | }
  28 | 
  29 | export async function irARegistro(page: Page): Promise<void> {
  30 |   await page.goto('/auth/register');
  31 | }
  32 | 
  33 | export async function irAInicioSesion(page: Page): Promise<void> {
  34 |   await page.goto('/auth/login');
  35 | }
  36 | 
  37 | export async function completarRegistro(page: Page, usuario: UsuarioRegistro): Promise<void> {
  38 |   await page.locator('[data-test="first-name"]').fill(usuario.firstName);
  39 |   await page.locator('[data-test="last-name"]').fill(usuario.lastName);
  40 |   await page.locator('[data-test="dob"]').fill('1990-01-01');
  41 |   await page.locator('[data-test="country"]').selectOption('US');
  42 |   await page.locator('[data-test="postal_code"]').fill('10001');
  43 |   await page.locator('[data-test="house_number"]').fill('1');
  44 |   await page.locator('[data-test="street"]').fill('123 Test Street');
  45 |   await page.locator('[data-test="city"]').fill('New York');
  46 |   await page.locator('[data-test="state"]').fill('New York');
  47 |   await page.locator('[data-test="phone"]').fill('2025550147');
  48 |   await page.locator('[data-test="email"]').fill(usuario.email);
  49 |   await page.locator('[data-test="password"]').fill(usuario.password);
  50 | }
  51 | 
  52 | export async function enviarRegistro(page: Page): Promise<void> {
  53 |   await page.locator('[data-test="register-submit"]').click();
  54 | }
  55 | 
  56 | export async function iniciarSesion(page: Page, email: string, password: string): Promise<void> {
  57 |   await page.locator('[data-test="email"]').fill(email);
  58 |   await page.locator('[data-test="password"]').fill(password);
> 59 |   const responsePromise = page.waitForResponse(
     |                                ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  60 |     response => response.url().endsWith('/users/login') && response.request().method() === 'POST',
  61 |   );
  62 |   await page.locator('[data-test="login-submit"]').click();
  63 |   const response = await responsePromise;
  64 |   if (!response.ok()) {
  65 |     throw new Error(`Login failed: HTTP ${response.status()} ${await response.text()}`);
  66 |   }
  67 | }
  68 | 
  69 | export async function registrarUsuario(page: Page, usuario: UsuarioRegistro): Promise<void> {
  70 |   await irARegistro(page);
  71 |   await completarRegistro(page, usuario);
  72 |   await enviarRegistro(page);
  73 | }
```