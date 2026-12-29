import type { APIRoute } from 'astro';
import { consumeMagicLink } from '../../lib/magic-link';
import { createSession } from '../../lib/session';
import { sessionTtlSeconds } from '../../lib/auth-token';
import { SESSION_COOKIE_NAME, sessionCookieOptions } from '../../lib/cookies';
import { recordAudit } from '../../lib/audit';

export const prerender = false;

export const GET: APIRoute = async ({ request, cookies, locals }) => {
  const url = new URL(request.url);
  const token = url.searchParams.get('token') ?? '';
  const ip = request.headers.get('cf-connecting-ip') ?? null;
  const ua = request.headers.get('user-agent') ?? null;

  if (!token) {
    return new Response('Bad Request', { status: 400 });
  }

  const result = await consumeMagicLink(token);

  if (!result.ok) {
    // すでにログインしている端末で、メールのリンクをもう一度押した場合。
    // リンクは使用済みだが、ログインは続いているので、そのまま会員ページへ通す。
    if (locals.member) {
      return Response.redirect(new URL('/members/', request.url), 303);
    }

    await recordAudit({
      memberId: null,
      event: 'sign_in_failed',
      // 期限切れ・使用済み・存在しない を分けて残す（以前は invalid_or_expired_token の一つだった）
      detail: { reason: `token_${result.reason}` },
      ip, userAgent: ua,
    });
    // 期限切れ・使用済みは「登録が済んでいない」とは別の文で案内する
    const m = result.reason === 'not_found' ? 'badlink' : result.reason;
    return Response.redirect(
      new URL(`/members/sign-in?m=${m}`, request.url),
      303,
    );
  }

  const ttl = sessionTtlSeconds(result.member);
  const session = await createSession(result.member.id, ttl);
  cookies.set(SESSION_COOKIE_NAME, session.session_id, sessionCookieOptions(ttl));

  await recordAudit({
    memberId: result.member.id,
    event: 'sign_in_success',
    ip, userAgent: ua,
  });

  const redirect = result.redirectTo && result.redirectTo.startsWith('/members')
    ? result.redirectTo
    : '/members/';

  return Response.redirect(new URL(redirect, request.url), 303);
};
