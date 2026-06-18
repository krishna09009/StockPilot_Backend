import { loadEnv } from '../src/config/env.js';

describe('environment validation', () => {
  it('rejects missing required configuration', () => {
    expect(() => loadEnv({})).toThrow('Invalid environment configuration');
  });

  it('parses valid configuration and defaults', () => {
    const env = loadEnv({
      DATABASE_URL: 'postgresql://user:pass@localhost:5432/app',
      CORS_ORIGINS: 'http://localhost:3000, https://example.com',
    });

    expect(env.CORS_ORIGINS).toEqual(['http://localhost:3000', 'https://example.com']);
    expect(env.PORT).toBe(3000);
  });
});
