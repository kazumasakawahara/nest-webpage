import type { APIRoute } from 'astro';
import { createServerClient } from '../../lib/supabase';

export const prerender = false;

/**
 * 会員ページのデータベース（Supabase）を起こしておくための入口。
 *
 * 無料プランの Supabase は、1週間ほど使われないと自動で止まる。止まると会員ページに
 * だれもログインできなくなる（2026-12-14 に実際に起きた）。
 * .github/workflows/db-keepalive.yml が毎日ここを呼び、いちばん軽い問い合わせを1回だけ流す。
 *
 * 返すのは成否だけ。会員の件数や中身は返さない。
 */
export const GET: APIRoute = async () => {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  try {
    const supabase = createServerClient();
    const { error } = await supabase.from('members').select('id', { head: true }).limit(1);
    if (error) {
      return new Response(JSON.stringify({ ok: false }), { status: 503, headers });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 503, headers });
  }
};
