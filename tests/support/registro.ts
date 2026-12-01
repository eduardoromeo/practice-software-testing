import { type UsuarioRegistro } from '../pages/register.page';

export type { UsuarioRegistro } from '../pages/register.page';

export const U1: UsuarioRegistro = {
  firstName: 'Customer',
  lastName: 'User',
  email: 'customer@practicesoftwaretesting.com',
  password: 'welcome01',
};

export function nuevoUsuario(overrides: Partial<UsuarioRegistro> = {}): UsuarioRegistro {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  return {
    firstName: 'Test',
    lastName: 'Customer',
    email: `test-${id}@example.com`,
    password: `Test-${id}aA1!`,
    ...overrides,
  };
}