import { type Locator, type Page } from '@playwright/test';

export interface LoginCredentials {
  email: string;
  password: string;
}

export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly registerLink: Locator;
  readonly form: Locator;
  readonly pageTitle: Locator;
  readonly navMenu: Locator;

  constructor(private readonly page: Page) {
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="login-submit"]');
    this.registerLink = page.locator('[data-test="register-link"]');
    this.form = page.locator('[data-test="login-form"]');
    this.pageTitle = page.locator('[data-test="page-title"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/auth/login');
  }

  async signIn(credentials: LoginCredentials): Promise<void> {
    await this.email.fill(credentials.email);
    await this.password.fill(credentials.password);
    const responsePromise = this.page.waitForResponse(
      response => response.url().endsWith('/users/login') && response.request().method() === 'POST',
    );
    await this.submitButton.click();
    const response = await responsePromise;
    if (!response.ok()) {
      throw new Error(`Login failed: HTTP ${response.status()} ${await response.text()}`);
    }
    await this.page.waitForURL(/\/(?:account|admin)(?:\/|$)/);
  }

  async navigateToRegistration(): Promise<void> {
    await this.registerLink.click();
  }
}
