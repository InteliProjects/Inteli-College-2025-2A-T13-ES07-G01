import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

// Mock Amplify Auth e Core para suprimir avisos de configuração
vi.mock('@aws-amplify/auth', () => ({
  signOut: vi.fn().mockResolvedValue(),
  // outros métodos se necessário
}))
vi.mock('@aws-amplify/core', () => ({
  Amplify: { configure: vi.fn() }
}))

// Suprimir avisos de act(...)
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    const allArgs = args.map(a => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ');
    if (
      allArgs.includes('not wrapped in act') ||
      allArgs.includes('Amplify has not been configured') ||
      allArgs.includes('ReactDOMTestUtils.act is deprecated') ||
      allArgs.includes('AuthUserPoolException: Auth UserPool not configured') ||
      allArgs.includes('AuthUserPoolException') ||
      allArgs.includes('UserPool not configured') ||
      allArgs.includes('Make sure to call Amplify.configure')
    ) {
      return;
    }
    originalError(...args);
  };
});
afterAll(() => {
  console.error = originalError;
});

// extends Vitest's expect with jest-dom matchers
expect.extend(matchers)

// cleanup after each test case
afterEach(() => {
  cleanup()
})