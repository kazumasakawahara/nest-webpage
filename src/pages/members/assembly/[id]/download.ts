import type { APIRoute } from 'astro';
import { createServerClient } from '../../../../lib/supabase';
import { createSignedPdfUrl } from '../../../../lib/pdf-url';
import { recordAudit } from '../../../../lib/audit';
import { isSeikaiin } from '../../../../lib/kubun';

export const prerender = false;

export const GET: APIRoute = async ({ params, request, locals, url }) => {
  const id = params.id;
  if (!id) return new Response('Bad Request', { status: 400 });

  // middleware で /members/assembly/* は正会員とスタッフだけを通すが、ここでも確かめる
  const member = locals.member;
  if (!member) return new Response('Unauthorized', { status: 401 });
  if (!isSeikaiin(member.role) && !member.is_staff) return new Response('Forbidden', { status: 403 });

  const inline = url.searchParams.get('inline') === '1';

  const supabase = createServerClient();
  const { data: doc } = await supabase
    .from('assembly_docs')
    .select('id, title, pdf_path, visible')
    .eq('id', id)
    .maybeSingle();

  // 非表示の資料は、登録したスタッフだけが確かめられる
  if (!doc || (!doc.visible && !member.is_staff)) {
    return new Response('Not Found', { status: 404 });
  }

  const signedUrl = await createSignedPdfUrl('assembly-docs', doc.pdf_path, { download: !inline });

  await recordAudit({
    memberId: member.id,
    event: 'pdf_download',
    detail: { kind: 'assembly', id, title: doc.title, mode: inline ? 'view' : 'download' },
    ip: request.headers.get('cf-connecting-ip'),
    userAgent: request.headers.get('user-agent'),
  });

  return Response.redirect(signedUrl, 302);
};
