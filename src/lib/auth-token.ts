/**
 * URL-safe な 32バイト ランダム文字列を返す。
 * マジックリンクトークン / セッションIDの両方に使う。
 *
 * Cloudflare Workers / Node v20+ 両方で動作する Web Crypto を使用。
 */
export function generateToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return base64urlEncode(bytes);
}

function base64urlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

// ログインのメールのリンクが使える時間。
// 15分だったころは、メールを開くまでに切れてしまう方が多かった（2026-12 の失敗4件中3件）。
// 「あとで開く」でも間に合うよう 24時間にしている。リンクが一度しか使えないのは変わらない。
export const MAGIC_LINK_TTL_SECONDS = 24 * 60 * 60;

// ログインが続く長さ。会員は半年、スタッフ（会員の名簿を扱える）は30日。
export const SESSION_TTL_SECONDS = 180 * 24 * 60 * 60;
export const STAFF_SESSION_TTL_SECONDS = 30 * 24 * 60 * 60;

export function sessionTtlSeconds(member: { is_staff: boolean }): number {
  return member.is_staff ? STAFF_SESSION_TTL_SECONDS : SESSION_TTL_SECONDS;
}

/** メールや画面に書く「◯時間以内」「◯分以内」の言い方 */
export function ttlLabel(seconds: number): string {
  if (seconds % 3600 === 0) return `${seconds / 3600}時間`;
  return `${Math.floor(seconds / 60)}分`;
}
