import { Resend } from 'resend';
import { getEnv } from './runtime-env';

function getResend(): Resend {
  const key = getEnv('RESEND_API_KEY');
  if (!key) throw new Error('RESEND_API_KEY is not set');
  return new Resend(key);
}

export interface MagicLinkEmailParams {
  to: string;
  displayName: string | null;
  magicLinkUrl: string;
  /** 「24時間」のような、リンクが使える長さの言い方 */
  expiresIn: string;
}

export async function sendMagicLinkEmail(p: MagicLinkEmailParams): Promise<void> {
  const resend = getResend();
  const from = getEnv('MAIL_FROM');
  if (!from) throw new Error('MAIL_FROM is not set');

  const greeting = p.displayName ? `${p.displayName} 様` : 'nest 会員の皆様';

  const text = [
    `${greeting}`,
    '',
    'NPO法人 nest 会員ページに入るためのリンクをお送りします。',
    '下のリンクを押すと、そのまま会員ページが開きます。パスワードは要りません。',
    '',
    p.magicLinkUrl,
    '',
    'このリンクが使えるのは、' + p.expiresIn + '以内に一度だけです。',
    '切れてしまったときは、会員ページのログイン画面からもう一度お送りします。',
    'お心当たりのない方は、このメールを捨ててください。',
    '',
    '——',
    'NPO法人 nest',
    '093-582-7018（月〜金 9:00〜18:00、祝日も営業）',
  ].join('\n');

  const { error } = await resend.emails.send({
    from,
    to: p.to,
    subject: '【nest】会員ページ ログインリンク',
    text,
  });

  if (error) throw new Error(`Resend send failed: ${error.message}`);
}
