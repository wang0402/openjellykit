import { describe, it, expect } from 'vitest';
import { releaseConfig } from './release-config.mjs';

const env = {
  NEXT_PUBLIC_SITE_URL: 'https://tools.example.org',
  NEXT_PUBLIC_CONTACT_EMAIL: 'support@example.org',
  NEXT_PUBLIC_ALLOW_INDEXING: 'true',
};

describe('public release settings', () => {
  it('uses the explicit public origin and mailbox', () =>
    expect(releaseConfig(env)).toEqual({
      origin: env.NEXT_PUBLIC_SITE_URL,
      email: env.NEXT_PUBLIC_CONTACT_EMAIL,
    }));
  it.each([
    '',
    'http://tools.example.org',
    'https://127.0.0.1',
    'https://[::1]',
    'https://test.localhost',
    'https://tools.example.org/path',
    'https://user@tools.example.org',
  ])('refuses invalid origin %s', (origin) => {
    expect(() => releaseConfig({ ...env, NEXT_PUBLIC_SITE_URL: origin })).toThrow('SITE_URL');
  });
  it.each([
    '',
    'hello@localhost',
    'x@example.org?bcc=other@example.org',
    'first..last@example.org',
  ])('refuses invalid mailbox %s', (email) => {
    expect(() => releaseConfig({ ...env, NEXT_PUBLIC_CONTACT_EMAIL: email })).toThrow(
      'CONTACT_EMAIL',
    );
  });
  it('catches accidental preview indexing settings', () =>
    expect(() => releaseConfig({ ...env, NEXT_PUBLIC_ALLOW_INDEXING: 'false' })).toThrow(
      'ALLOW_INDEXING',
    ));
});
