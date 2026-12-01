import { test as base, expect } from '@playwright/test';
import { HomePage } from './pages/home.page';
import { LoginPage } from './pages/login.page';
import { ProductPage } from './pages/product.page';
import { RegisterPage } from './pages/register.page';

type PageObjects = {
  homePage: HomePage;
  loginPage: LoginPage;
  productPage: ProductPage;
  registerPage: RegisterPage;
};

export const test = base.extend<PageObjects>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
});

export { expect };
