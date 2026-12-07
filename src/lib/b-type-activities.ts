// 就労継続支援B型のページ（/b-type/）の「日々の活動」に並べる nest News の記事を選ぶ。
// 記事の frontmatter に bType: true と書くと並ぶ。下書きは除き、新しい順。

interface NewsLike {
  data: { bType?: boolean; draft?: boolean; date: Date };
}

export function bTypeActivities<T extends NewsLike>(items: T[]): T[] {
  return items
    .filter((item) => item.data.bType && !item.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
