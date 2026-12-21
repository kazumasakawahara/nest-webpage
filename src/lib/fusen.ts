// 「週刊・制度の付箋」（/fusen/）の分類・札・対象サービスと、号の並べ方。
// 1号＝1ファイル（src/content/fusen/<発行日>.yaml）。書き方は docs/fusen-runbook.md。
// 付箋は「トピック」で1本に選ばなかった動きを、短く並べるためのもの。解説はトピックの役目。

export const FUSEN_TITLE = '週刊・制度の付箋';

/** ボードの頭と、付箋を開いた中の両方に出す注意書き */
export const FUSEN_CAUTION_LEAD = 'AIが調べてまとめたものです。';
export const FUSEN_CAUTION_BODY = '誤りがあるかもしれません。必ずご自身で原文をご確認ください。';

// 付箋の色＝内容の分類。増やすときは FusenBoard.astro の色（.fusen-note--<key>）も足す
export const FUSEN_CAT_KEYS = ['houshu', 'kijun', 'kenri', 'shingi', 'tokei'] as const;
export type FusenCat = (typeof FUSEN_CAT_KEYS)[number];

export const FUSEN_CAT_LABELS: Record<FusenCat, string> = {
  houshu: '報酬・加算',
  kijun: '運営基準・指定',
  kenri: '虐待防止・権利擁護',
  shingi: '審議会の動き',
  tokei: '統計・調査',
};

// 付箋の表に出す札。proposed／decided はトピックの札（src/lib/topic-scenes.ts）と同じ意味・同じ見た目。
// published＝統計や調査結果など、案でも決定でもない「公表された資料」
export const FUSEN_STAGE_KEYS = ['proposed', 'decided', 'published'] as const;
export type FusenStage = (typeof FUSEN_STAGE_KEYS)[number];

export const FUSEN_STAGE_LABELS: Record<FusenStage, string> = {
  proposed: 'まだ案の段階',
  decided: '決まったこと',
  published: '公表された資料',
};

export const FUSEN_SVC_KEYS = ['gh', 'b'] as const;
export type FusenSvc = (typeof FUSEN_SVC_KEYS)[number];

export const FUSEN_SVC_LABELS: Record<FusenSvc, string> = {
  gh: 'グループホーム',
  b: 'B型',
};

export interface FusenLink {
  label: string;
  url: string;
}

export interface FusenNote {
  cat: FusenCat;
  svc: FusenSvc[];
  /** 資料の日付。表示用の文字（例：「12月17日」） */
  date: string;
  /** 出した機関・会議 */
  org: string;
  title: string;
  stage: FusenStage;
  /** 概要。1要素＝1行。2〜3行まで */
  body: string[];
  /** 原文（一次情報）への案内。1つ以上 */
  links: FusenLink[];
  /** くわしく書いたトピックの記事があるときの id（ファイル名から .md を除いたもの） */
  topic?: string;
}

/**
 * 号の見出しに出す期間。「2026年12月14日〜21日」。月や年をまたぐときは、またいだ側にも月（年）を付ける。
 * YAML の日付は UTC の0時として読まれるので、ビルドする場所の時刻に左右されないよう UTC で取り出す。
 */
export function issueLabel(from: Date, to: Date): string {
  const y1 = from.getUTCFullYear();
  const m1 = from.getUTCMonth() + 1;
  const d1 = from.getUTCDate();
  const y2 = to.getUTCFullYear();
  const m2 = to.getUTCMonth() + 1;
  const d2 = to.getUTCDate();
  const head = `${y1}年${m1}月${d1}日`;
  if (y1 !== y2) return `${head}〜${y2}年${m2}月${d2}日`;
  if (m1 !== m2) return `${head}〜${m2}月${d2}日`;
  if (d1 !== d2) return `${head}〜${d2}日`;
  return head;
}

/** 「2026年12月21日」。調べた日の表示用 */
export function dayLabel(d: Date): string {
  return `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;
}

/** 新しい号が先。期間の終わりの日で比べる */
export function sortIssues<T extends { data: { to: Date } }>(issues: T[]): T[] {
  return [...issues].sort((a, b) => b.data.to.getTime() - a.data.to.getTime());
}

/**
 * トップページの案内に見せる付箋を選ぶ。色が偏らないよう、まず分類ごとに最初の1枚を並び順のまま取り、
 * 足りなければ残りを並び順で足す。元の配列は変えない。
 */
export function pickTeaser<T extends { cat: FusenCat }>(notes: T[], max: number): T[] {
  const seen = new Set<FusenCat>();
  const first = notes.filter((n) => (seen.has(n.cat) ? false : (seen.add(n.cat), true)));
  const rest = notes.filter((n) => !first.includes(n));
  return [...first, ...rest].slice(0, max);
}

/** 付箋が1枚以上ある分類だけを、FUSEN_CAT_KEYS の順で、枚数つきで返す（絞り込みのボタン用） */
export function catCounts(notes: { cat: FusenCat }[]): { key: FusenCat; label: string; count: number }[] {
  return FUSEN_CAT_KEYS.map((key) => ({
    key,
    label: FUSEN_CAT_LABELS[key],
    count: notes.filter((n) => n.cat === key).length,
  })).filter((c) => c.count > 0);
}

/** 付箋が1枚以上ある対象サービスだけを、FUSEN_SVC_KEYS の順で、枚数つきで返す */
export function svcCounts(notes: { svc: readonly FusenSvc[] }[]): { key: FusenSvc; label: string; count: number }[] {
  return FUSEN_SVC_KEYS.map((key) => ({
    key,
    label: FUSEN_SVC_LABELS[key],
    count: notes.filter((n) => n.svc.includes(key)).length,
  })).filter((s) => s.count > 0);
}
