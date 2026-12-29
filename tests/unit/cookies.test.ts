import { describe, it, expect } from 'vitest';
import { sessionCookieOptions, SESSION_COOKIE_NAME } from '~/lib/cookies';

describe('sessionCookieOptions', () => {
  it('HttpOnly / Secure / SameSite=Lax を持つ', () => {
    const opts = sessionCookieOptions();
    expect(opts.httpOnly).toBe(true);
    expect(opts.secure).toBe(true);
    expect(opts.sameSite).toBe('lax');
  });

  it('何も渡さなければ、会員の長さ（180日）の maxAge を持つ', () => {
    const opts = sessionCookieOptions();
    expect(opts.maxAge).toBe(180 * 24 * 60 * 60);
  });

  it('渡した長さを maxAge にする（スタッフは30日）', () => {
    expect(sessionCookieOptions(30 * 24 * 60 * 60).maxAge).toBe(30 * 24 * 60 * 60);
  });

  it('path が "/" である', () => {
    expect(sessionCookieOptions().path).toBe('/');
  });
});

describe('SESSION_COOKIE_NAME', () => {
  it('"nest_sess" である', () => {
    expect(SESSION_COOKIE_NAME).toBe('nest_sess');
  });
});
