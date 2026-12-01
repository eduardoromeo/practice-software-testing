import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly productNames: Locator;
  readonly sort: Locator;
  readonly searchQuery: Locator;
  readonly navHome: Locator;
  readonly navCategories: Locator;
  readonly navContact: Locator;
  readonly navSignIn: Locator;
  readonly navbarToggler: Locator;
  readonly body: Locator;

  constructor(private readonly page: Page) {
    this.productNames = page.locator('[data-test="product-name"]');
    this.sort = page.locator('[data-test="sort"]');
    this.searchQuery = page.locator('[data-test="search-query"]');
    this.navHome = page.locator('[data-test="nav-home"]');
    this.navCategories = page.locator('[data-test="nav-categories"]');
    this.navContact = page.locator('[data-test="nav-contact"]');
    this.navSignIn = page.locator('[data-test="nav-sign-in"]');
    this.navbarToggler = page.locator('.navbar-toggler');
    this.body = page.locator('body');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openSignIn(): Promise<void> {
    await this.open();
    await this.navigateToSignIn();
  }

  async navigateToSignIn(): Promise<void> {
    await this.navSignIn.click();
  }

  async openCatalog(): Promise<void> {
    await this.open();
    await this.productNames.first().waitFor({ state: 'visible' });
  }

  async visibleProductNames(): Promise<string[]> {
    return (await this.productNames.allTextContents()).map(name => name.trim());
  }

  productCard(id: string | number): Locator {
    return this.page.locator(`[data-test="product-${id}"]`);
  }

  productName(id: string | number): Locator {
    return this.productCard(id).locator('[data-test="product-name"]');
  }

  productPrice(id: string | number): Locator {
    return this.productCard(id).locator('[data-test="product-price"]');
  }

  productImage(id: string | number): Locator {
    return this.productCard(id).locator('img');
  }

  async hasNoHorizontalOverflow(): Promise<boolean> {
    return this.page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  }

  async setViewportSize(width: number, height: number): Promise<void> {
    await this.page.setViewportSize({ width, height });
  }

  async scrollDown(): Promise<void> {
    await this.page.mouse.wheel(0, 1200);
  }
}
