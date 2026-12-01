import { type Locator, type Page, type Response } from '@playwright/test';
import { API_URL } from '../support/constants';

export interface ProductFormData {
  name: string;
  price: string;
  categoryId?: string;
}

export class ProductPage {
  readonly name: Locator;
  readonly description: Locator;
  readonly stock: Locator;
  readonly price: Locator;
  readonly brand: Locator;
  readonly category: Locator;
  readonly image: Locator;
  readonly submitButton: Locator;
  readonly searchQuery: Locator;
  readonly searchButton: Locator;
  readonly unitPrice: Locator;
  readonly requiredNameError: Locator;

  constructor(private readonly page: Page) {
    this.name = page.locator('[data-test="name"]');
    this.description = page.locator('[data-test="description"]');
    this.stock = page.locator('[data-test="stock"]');
    this.price = page.locator('[data-test="price"]');
    this.brand = page.locator('[data-test="brand-id"]');
    this.category = page.locator('[data-test="category-id"]');
    this.image = page.locator('[data-test="product-image-id"]');
    this.submitButton = page.locator('[data-test="product-submit"]');
    this.searchQuery = page.locator('[data-test="product-search-query"]');
    this.searchButton = page.locator('[data-test="product-search-submit"]');
    this.unitPrice = page.locator('[data-test="unit-price"]');
    this.requiredNameError = page.getByText('Name is required');
  }

  async openCreateForm(): Promise<void> {
    await this.page.goto('/admin/products/add');
    await this.submitButton.waitFor({ state: 'visible' });
  }

  async fillForm(product: ProductFormData): Promise<void> {
    await this.name.fill(product.name);
    await this.description.fill('QA product created for Playwright tests');
    await this.stock.fill('10');
    await this.price.fill(product.price);
    await this.brand.selectOption({ index: 1 });
    if (product.categoryId) {
      await this.category.selectOption(product.categoryId);
    }
    await this.image.selectOption({ index: 1 });
  }

  async submitForm(): Promise<Response | null> {
    const requestPromise = this.page.waitForRequest(
      request => request.url() === `${API_URL}/products`
        && request.method() === 'POST',
      { timeout: 5000 },
    ).catch((error: unknown) => {
      if (error instanceof Error && error.name === 'TimeoutError') {
        return null;
      }
      throw error;
    });

    await this.submitButton.click();
    const request = await requestPromise;
    if (!request) {
      return null;
    }

    const response = await request.response();
    if (!response) {
      throw new Error(`Product POST did not return an HTTP response: ${request.failure()?.errorText ?? 'unknown failure'}`);
    }

    return response;
  }

  async openProductList(): Promise<void> {
    await this.page.goto('/admin/products');
    await this.searchQuery.waitFor({ state: 'visible' });
  }

  async searchProduct(name: string): Promise<void> {
    await this.searchQuery.fill(name);
    await this.searchButton.click();
  }

  productRow(name: string): Locator {
    return this.page.locator('tbody tr').filter({ hasText: name });
  }

  async openProduct(id: string | number): Promise<void> {
    await this.page.goto(`/product/${id}`);
  }
}
