// 会員ホーム（/members/）の季節の飾りとあいさつ。
// 日本時間の月で季節と添える一言が決まり、時刻で「おはようございます」などが変わる。
// 一言を直すときは MONTHS の line を書き換える。

export const SEASONS = ['haru', 'natsu', 'aki', 'fuyu'] as const;
export type Season = (typeof SEASONS)[number];

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

interface MonthWords {
  /** 月の和名 */
  wamei: string;
  /** あいさつに添える一言 */
  line: string;
}

const MONTHS: readonly MonthWords[] = [
  { wamei: '睦月', line: '年が明けました。今年もよろしくお願いいたします。' },
  { wamei: '如月', line: '寒い日が続きますが、日ざしは少しずつ長くなってきました。' },
  { wamei: '弥生', line: '木の芽がふくらむ頃になりました。' },
  { wamei: '卯月', line: '桜の便りが届く頃です。新しい年度が始まりました。' },
  { wamei: '皐月', line: '若葉がまぶしい季節になりました。' },
  { wamei: '水無月', line: '雨の日が増えてきました。足元にお気をつけください。' },
  { wamei: '文月', line: '暑さが本番になりました。水分をこまめにお取りください。' },
  { wamei: '葉月', line: '暑い日が続きます。無理をなさらずお過ごしください。' },
  { wamei: '長月', line: '朝晩に、少しずつ秋の気配が出てきました。' },
  { wamei: '神無月', line: '空が高くなり、過ごしやすい頃になりました。' },
  { wamei: '霜月', line: '木々が色づいてきました。朝晩は冷えますので、暖かくしてお過ごしください。' },
  { wamei: '師走', line: '今年も残りわずかになりました。暖かくしてお過ごしください。' },
];

/** 季節ごとの代表の月（見本の表示で、季節に合う一言を出すため） */
const SAMPLE_MONTH: Record<Season, number> = { haru: 4, natsu: 7, aki: 11, fuyu: 12 };

function jstParts(now: Date): { month: number; hour: number } {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  return { month: jst.getUTCMonth() + 1, hour: jst.getUTCHours() };
}

/** 3〜5月は春、6〜8月は夏、9〜11月は秋、12〜2月は冬 */
export function seasonOfMonth(month: number): Season {
  if (month >= 3 && month <= 5) return 'haru';
  if (month >= 6 && month <= 8) return 'natsu';
  if (month >= 9 && month <= 11) return 'aki';
  return 'fuyu';
}

/** 5時〜10時は朝、10時〜18時は昼、それ以外は夜（日本時間） */
export function greetingOfHour(hour: number): string {
  if (hour >= 5 && hour < 10) return 'おはようございます';
  if (hour >= 10 && hour < 18) return 'こんにちは';
  return 'こんばんは';
}

export function isSeason(value: unknown): value is Season {
  return typeof value === 'string' && (SEASONS as readonly string[]).includes(value);
}

export interface Kisetsu {
  season: Season;
  /** 例：「12月　師走」 */
  label: string;
  line: string;
  greeting: string;
}

/**
 * いまの季節とあいさつ。preview に季節を渡すと、その季節の飾りと一言で返す（ほかの季節の見え方を確かめる用）。
 */
export function kisetsuOf(now: Date, preview?: Season): Kisetsu {
  const { month: thisMonth, hour } = jstParts(now);
  const month = preview && preview !== seasonOfMonth(thisMonth) ? SAMPLE_MONTH[preview] : thisMonth;
  const words = MONTHS[month - 1];
  return {
    season: seasonOfMonth(month),
    label: `${month}月　${words.wamei}`,
    line: words.line,
    greeting: greetingOfHour(hour),
  };
}
