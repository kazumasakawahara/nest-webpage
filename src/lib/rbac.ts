import { isSeikaiin, type Kubun } from './kubun';

export interface Member {
  id: string;
  email: string;
  display_name: string | null;
  role: Kubun;
  is_staff: boolean;
}

const PUBLIC_PATHS = [
  '/members/sign-in',
  '/members/verify',
  '/members/sign-out',
];

const FAMILY_PREFIXES = ['/members/family'];
const ADMIN_PREFIXES = ['/members/admin'];
// 総会の資料は正会員（家族・支援者）だけ。登録するスタッフも確かめられるように入れる
const ASSEMBLY_PREFIXES = ['/members/assembly'];

function startsWithAny(path: string, prefixes: string[]): boolean {
  return prefixes.some((p) => path === p || path.startsWith(p + '/'));
}

export function isPublicRoute(path: string): boolean {
  // Astro.url.pathname にクエリ文字列は含まれないため完全一致のみ
  return PUBLIC_PATHS.includes(path);
}

export function canAccessRoute(member: Member | null, path: string): boolean {
  if (isPublicRoute(path)) return true;
  if (!path.startsWith('/members/')) return true;
  if (!member) return false;

  if (startsWithAny(path, ADMIN_PREFIXES)) return member.is_staff;
  if (startsWithAny(path, FAMILY_PREFIXES)) return member.role === 'family';
  if (startsWithAny(path, ASSEMBLY_PREFIXES)) return isSeikaiin(member.role) || member.is_staff;

  // /members/* の残りは member 以上
  return true;
}
