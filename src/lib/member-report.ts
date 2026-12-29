// 会員ページ「活動報告とお礼」に載せる数字と、この1年の記事の選び方。
// 数字は、情報公開のページに載せている活動計算書から写す。年度が替わったら、新しい年度を先頭に足す。

export interface ReportYear {
  /** 例: 令和7年度 */
  label: string;
  /** 例: 2025年4月1日〜2026年3月31日 */
  period: string;
  /** 受取会費（円） */
  fees: number;
  /** 受取寄付金（円） */
  donations: number;
  /** 出どころの書類 */
  source: { title: string; file: string };
}

export const REPORT_YEARS: ReportYear[] = [
  {
    label: '令和7年度',
    period: '2025年4月1日〜2026年3月31日',
    fees: 183_000,
    donations: 510_079,
    source: { title: '令和7年度 活動計算書', file: '/pdfs/disclosure/nest-r7-katsudo-keisansho.pdf' },
  },
];

export const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`;

export interface NewsLike {
  id: string;
  data: { title: string; date: Date; tag: string; draft?: boolean; eventDate?: Date };
}

/** 活動の様子が分かる記事（催しと事業所）を、過去1年ぶん、新しい順に max 本まで選ぶ。催しの告知（eventDate のある記事）は入れず、開催の報告だけにする */
export function pickYearNews<T extends NewsLike>(items: T[], now: Date, max = 8): T[] {
  const from = new Date(now);
  from.setFullYear(from.getFullYear() - 1);
  return items
    .filter(({ data }) => !data.draft && !data.eventDate && (data.tag === 'イベント' || data.tag === '事業所'))
    .filter(({ data }) => data.date.getTime() > from.getTime() && data.date.getTime() <= now.getTime())
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .slice(0, max);
}
