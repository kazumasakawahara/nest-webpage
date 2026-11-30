// トピック・寄稿の「あわせて読む」。記事の frontmatter に themes（テーマ）を書くと、
// 同じテーマを持つ記事が、コーナー（トピック／親なき後の寄稿／意思決定支援の寄稿）をまたいで記事の末尾に並ぶ。
// テーマを増やすときはここに足す。増やしすぎると記事どうしが重ならなくなるので、少なく保つ。

export const THEME_KEYS = ['oyanakiato', 'kouken', 'kenri', 'iryo', 'houshu'] as const;
export type Theme = (typeof THEME_KEYS)[number];

export const THEME_LABELS: Record<Theme, string> = {
  oyanakiato: '親なき後の備え',
  kouken: '成年後見',
  kenri: '意思決定支援・権利擁護',
  iryo: '医療・医療的ケア',
  houshu: '報酬改定',
};

export interface ThemedEntry {
  url: string;
  title: string;
  /** コーナーの名前（札として出す） */
  corner: string;
  date: Date;
  themes: readonly Theme[];
}

/**
 * current と同じテーマを持つ記事を、重なるテーマの多い順 → 新しい順に max 本まで返す。
 * current 自身（url が同じもの）は除く。
 */
export function pickRelated<T extends ThemedEntry>(current: { url: string; themes: readonly Theme[] }, all: T[], max = 3): T[] {
  const shared = (e: T) => e.themes.filter((t) => current.themes.includes(t)).length;
  return all
    .filter((e) => e.url !== current.url && shared(e) > 0)
    .sort((a, b) => shared(b) - shared(a) || b.date.getTime() - a.date.getTime() || a.url.localeCompare(b.url))
    .slice(0, max);
}
