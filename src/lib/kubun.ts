// 会員の区分（members.role）。名簿の区分は「家族（正会員）」「支援者（正会員）」「賛助会員」の3つ。
// 'member' は、区分がまだ付いていない会員（これまでの「全会員」）で、事務局が3つのどれかに付け直す。

export type Kubun = 'member' | 'family' | 'supporter' | 'sanjo';

export const KUBUN_VALUES: Kubun[] = ['family', 'supporter', 'sanjo', 'member'];

export const KUBUN_LABEL: Record<Kubun, string> = {
  family: '家族（正会員）',
  supporter: '支援者（正会員）',
  sanjo: '賛助会員',
  member: '区分なし（これから付ける）',
};

export function isKubun(value: unknown): value is Kubun {
  return typeof value === 'string' && (KUBUN_VALUES as string[]).includes(value);
}

/** 正会員（総会を構成する会員）かどうか */
export function isSeikaiin(role: Kubun): boolean {
  return role === 'family' || role === 'supporter';
}

/** 総会の資料の PDF として受け付けるか（PDF で、20MB まで） */
export const ASSEMBLY_PDF_MAX_BYTES = 20 * 1024 * 1024;
export function checkAssemblyPdf(file: { name: string; size: number; type: string } | null): string | null {
  if (!file || file.size === 0) return 'PDF のファイルを選んでください。';
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) return 'PDF のファイルだけ登録できます。';
  if (file.size > ASSEMBLY_PDF_MAX_BYTES) return 'ファイルが大きすぎます（20MB まで）。';
  return null;
}
