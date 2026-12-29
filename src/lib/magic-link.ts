import { createServerClient } from './supabase';
import { generateToken, MAGIC_LINK_TTL_SECONDS } from './auth-token';
import type { Member } from './rbac';

/**
 * メアドに該当する会員にマジックリンクトークンを発行する。
 * 該当会員が存在しなければ null。
 */
export async function issueMagicLink(
  email: string,
  redirectTo: string | null = null,
): Promise<{ token: string; member: Member } | null> {
  const supabase = createServerClient();

  const { data: member, error: memberError } = await supabase
    .from('members')
    .select('id, email, display_name, role, is_staff')
    .eq('email', email.toLowerCase().trim())
    .is('deleted_at', null)
    .maybeSingle();

  if (memberError || !member) return null;

  const token = generateToken();
  const expiresAt = new Date(Date.now() + MAGIC_LINK_TTL_SECONDS * 1000).toISOString();

  const { error } = await supabase
    .from('magic_link_tokens')
    .insert({
      token,
      member_id: member.id,
      expires_at: expiresAt,
      redirect_to: redirectTo,
    });

  if (error) throw new Error(`Failed to insert magic_link_token: ${error.message}`);

  return { token, member: member as Member };
}

/**
 * リンクが使えなかった理由。
 * - expired: 期限が切れた
 * - used: すでに一度使われた
 * - not_found: そういうリンクは無い（書きかえられた、会員が退会した など）
 */
export type MagicLinkFailure = 'expired' | 'used' | 'not_found';

export type ConsumeResult =
  | { ok: true; member: Member; redirectTo: string | null }
  | { ok: false; reason: MagicLinkFailure };

/**
 * トークンを検証して該当会員と redirect_to を返す。
 * 検証成功時に used_at をセット（単回限り）。
 */
export async function consumeMagicLink(token: string): Promise<ConsumeResult> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('magic_link_tokens')
    .select(`
      token, expires_at, used_at, redirect_to,
      members:members!inner (id, email, display_name, role, is_staff, deleted_at)
    `)
    .eq('token', token)
    .maybeSingle();

  if (error || !data) return { ok: false, reason: 'not_found' };
  if (data.used_at) return { ok: false, reason: 'used' };
  if (new Date(data.expires_at) <= new Date()) return { ok: false, reason: 'expired' };
  // @ts-expect-error supabase nested type
  const m = data.members;
  if (!m || m.deleted_at) return { ok: false, reason: 'not_found' };

  // 単回限りでマークする — UPDATE が実際に何行更新したかを返り値で確認する
  const { data: updated, error: updateError } = await supabase
    .from('magic_link_tokens')
    .update({ used_at: new Date().toISOString() })
    .eq('token', token)
    .is('used_at', null)
    .select('token');

  // updateError か、または該当行が無い（同時アクセスで既に消費済み）場合は失敗
  if (updateError || !updated || updated.length === 0) return { ok: false, reason: 'used' };

  return {
    ok: true,
    member: {
      id: m.id, email: m.email, display_name: m.display_name,
      role: m.role, is_staff: m.is_staff,
    },
    redirectTo: data.redirect_to,
  };
}
