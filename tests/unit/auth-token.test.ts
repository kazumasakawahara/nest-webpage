import { describe, it, expect } from 'vitest';
import {
  generateToken,
  MAGIC_LINK_TTL_SECONDS,
  sessionTtlSeconds,
  ttlLabel,
} from '~/lib/auth-token';

describe('generateToken', () => {
  it('43文字以上の base64url 文字列を返す', () => {
    const t = generateToken();
    expect(t).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(t.length).toBeGreaterThanOrEqual(43);
  });

  it('呼び出し毎に異なる値を返す', () => {
    const a = generateToken();
    const b = generateToken();
    expect(a).not.toBe(b);
  });
});

describe('ログインのリンクと、ログインが続く長さ', () => {
  it('メールのリンクは24時間使える', () => {
    expect(MAGIC_LINK_TTL_SECONDS).toBe(24 * 60 * 60);
    expect(ttlLabel(MAGIC_LINK_TTL_SECONDS)).toBe('24時間');
  });

  it('時間で割り切れない長さは分で言う', () => {
    expect(ttlLabel(15 * 60)).toBe('15分');
  });

  it('会員は180日、スタッフは30日', () => {
    expect(sessionTtlSeconds({ is_staff: false })).toBe(180 * 24 * 60 * 60);
    expect(sessionTtlSeconds({ is_staff: true })).toBe(30 * 24 * 60 * 60);
  });
});
