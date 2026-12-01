import { type APIRequestContext, type Response } from '@playwright/test';
import { type LoginPage } from '../pages/login.page';
import { API_URL } from './constants';

const adminCredentials = {
  email: 'admin@practicesoftwaretesting.com',
  password: 'welcome01',
};

interface ApiProduct {
  id: string;
  name: string;
  price: number;
  category_id: string;
  category?: { id: string };
}

interface ApiCategory {
  id: string;
  name: string;
}

interface HttpResponse {
  ok(): boolean;
  status(): number;
  text(): Promise<string>;
}

function getItems<T>(body: unknown, endpoint: string): T[] {
  if (Array.isArray(body)) {
    return body as T[];
  }

  if (body && typeof body === 'object' && 'data' in body && Array.isArray(body.data)) {
    return body.data as T[];
  }

  throw new Error(`Unexpected response from ${endpoint}`);
}

async function assertOk(response: HttpResponse, action: string): Promise<void> {
  if (!response.ok()) {
    throw new Error(`${action} failed: HTTP ${response.status()} ${await response.text()}`);
  }
}

export function uniq(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function nombreQa(name: string): string {
  return `${name} ${uniq()}`;
}

function slugDe(name: string): string {
  return `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${uniq()}`
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

export class Limpieza {
  private readonly productIds: string[] = [];
  private readonly categoryIds: string[] = [];
  private accessToken?: string;

  constructor(private readonly request: APIRequestContext) {}

  async categoria(name: string): Promise<ApiCategory> {
    const response = await this.request.post(`${API_URL}/categories`, {
      data: { name, slug: slugDe(name) },
    });
    await assertOk(response, 'Creating QA category');
    const category = await response.json() as ApiCategory;
    this.categoryIds.push(category.id);
    return category;
  }

  async producto(name: string, categoryId: string): Promise<ApiProduct> {
    const [brandResponse, imageResponse] = await Promise.all([
      this.request.get(`${API_URL}/brands`),
      this.request.get(`${API_URL}/images`),
    ]);
    await assertOk(brandResponse, 'Loading brands');
    await assertOk(imageResponse, 'Loading product images');
    const [brand] = getItems<{ id: string }>(await brandResponse.json(), '/brands');
    const [image] = getItems<{ id: string }>(await imageResponse.json(), '/images');
    if (!brand || !image) {
      throw new Error('Cannot create a QA product without a brand and product image');
    }

    const response = await this.request.post(`${API_URL}/products`, {
      data: {
        name,
        description: 'QA product created for Playwright tests',
        price: 12.5,
        category_id: categoryId,
        brand_id: brand.id,
        product_image_id: image.id,
        is_location_offer: false,
        is_rental: false,
        stock: 10,
      },
    });
    await assertOk(response, 'Creating QA product');
    const product = await response.json() as ApiProduct;
    this.vigilarProducto(product.id);
    return product;
  }

  vigilarProducto(id: string | number): void {
    const productId = String(id);
    if (!this.productIds.includes(productId)) {
      this.productIds.push(productId);
    }
  }

  async vigilarProductoCreado(response: Response | null): Promise<void> {
    if (response?.status() !== 201) {
      return;
    }

    const body: unknown = await response.json();
    if (
      typeof body !== 'object'
      || body === null
      || !('id' in body)
      || (typeof body.id !== 'string' && typeof body.id !== 'number')
    ) {
      throw new Error('Product creation response did not contain a valid ID');
    }

    this.vigilarProducto(body.id);
  }

  async todo(): Promise<void> {
    if (this.productIds.length === 0 && this.categoryIds.length === 0) {
      return;
    }

    const headers = { Authorization: `Bearer ${await this.token()}` };
    for (const id of this.productIds.reverse()) {
      const response = await this.request.delete(`${API_URL}/products/${id}`, { headers });
      await assertOk(response, `Deleting QA product ${id}`);
    }
    for (const id of this.categoryIds.reverse()) {
      const response = await this.request.delete(`${API_URL}/categories/${id}`, { headers });
      await assertOk(response, `Deleting QA category ${id}`);
    }
  }

  private async token(): Promise<string> {
    if (this.accessToken) {
      return this.accessToken;
    }

    const response = await this.request.post(`${API_URL}/users/login`, { data: adminCredentials });
    await assertOk(response, 'Authenticating admin for QA cleanup');
    const body = await response.json() as { access_token?: string };
    if (!body.access_token) {
      throw new Error('Admin login response did not contain an access token');
    }
    this.accessToken = body.access_token;
    return this.accessToken;
  }
}

export async function iniciarSesion(login: LoginPage): Promise<void> {
  await login.open();
  await login.signIn(adminCredentials);
}

export async function productoPorNombre(
  request: APIRequestContext,
  name: string,
): Promise<ApiProduct[]> {
  if (!name) {
    throw new Error('Product name must not be empty');
  }

  const products = await todosLosProductos(request);
  return products.filter(product => product.name === name);
}

export async function productosPorCategoria(
  request: APIRequestContext,
  categoryId: string,
): Promise<ApiProduct[]> {
  const products = await todosLosProductos(request);
  return products.filter(product => product.category_id === categoryId);
}

async function todosLosProductos(request: APIRequestContext): Promise<ApiProduct[]> {
  const firstPageResponse = await request.get(`${API_URL}/products?page=1`);
  await assertOk(firstPageResponse, 'Loading products');
  const firstPage = await firstPageResponse.json() as { data: ApiProduct[]; last_page?: number };
  const products = [...getItems<ApiProduct>(firstPage, '/products')];
  const lastPage = firstPage.last_page ?? 1;

  for (let page = 2; page <= lastPage; page++) {
    const response = await request.get(`${API_URL}/products?page=${page}`);
    await assertOk(response, `Loading products page ${page}`);
    products.push(...getItems<ApiProduct>(await response.json(), '/products'));
  }

  return products;
}

export async function productoDeApi(
  request: APIRequestContext,
  id: string,
): Promise<{ body: ApiProduct }> {
  const response = await request.get(`${API_URL}/products/${id}`);
  await assertOk(response, `Loading product ${id}`);
  return { body: await response.json() as ApiProduct };
}
