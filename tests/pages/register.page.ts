import { type Locator, type Page } from '@playwright/test';

export interface UsuarioRegistro {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export class RegisterPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly dateOfBirth: Locator;
  readonly country: Locator;
  readonly postalCode: Locator;
  readonly houseNumber: Locator;
  readonly street: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly phone: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly form: Locator;
  readonly error: Locator;
  readonly body: Locator;
  readonly specialCharacterOutcome: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.dateOfBirth = page.locator('[data-test="dob"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.phone = page.locator('[data-test="phone"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="register-submit"]');
    this.form = page.locator('[data-test="register-form"]');
    this.error = page.locator('[data-test="register-error"]');
    this.body = page.locator('body');
    this.specialCharacterOutcome = page.locator(
      '[data-test="login-form"], [data-test="register-error"], [data-test="first-name-error"], [data-test="last-name-error"]',
    );
  }

  async open(): Promise<void> {
    await this.page.goto('/auth/register');
  }

  async fill(user: UsuarioRegistro): Promise<void> {
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.dateOfBirth.fill('1990-01-01');
    await this.country.selectOption('US');
    await this.postalCode.fill('10001');
    const addressLookup = this.page.waitForResponse(
      response => response.url().includes('/postcode-lookup'),
    );
    await this.houseNumber.fill('1');
    await addressLookup;
    await this.page.waitForLoadState('networkidle');
    await this.street.fill('123 Test Street');
    await this.city.fill('New York');
    await this.state.fill('New York');
    await this.phone.fill('2025550147');
    await this.email.fill(user.email);
    await this.password.fill(user.password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  field(name: string): Locator {
    return this.page.locator(`[data-test="${name}"]`);
  }

  fieldError(name: string): Locator {
    return this.page.locator(`[data-test="${name}-error"]`);
  }
}
