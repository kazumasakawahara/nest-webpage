// 会員ホーム（/members/）に届く「nest からの季節の便り」。
// 日本時間の日付が from〜to の間にあるカードを1枚、封筒に入れて出す。どの期間にも当たらない日は何も出さない。
// 文面を直すときは lines を、出す期間を変えるときは from・to（月と日）を書き換える。
// 絵は src/components/members/TayoriCard.astro に、key ごとに描いてある。カードを足すときは両方に足す。

export const TAYORI_KEYS = ['christmas', 'nenga', 'valentine'] as const;
export type TayoriKey = (typeof TAYORI_KEYS)[number];

type MonthDay = readonly [month: number, day: number];

export interface Tayori {
  key: TayoriKey;
  from: MonthDay;
  to: MonthDay;
  /** 封筒に添える言葉 */
  envelope: string;
  /** カードの題 */
  title: string;
  /** 題に添える欧文 */
  en: string;
  /** 本文。1要素が1段落 */
  lines: readonly string[];
  /** 差出人 */
  from_name: string;
}

export const TAYORI: readonly Tayori[] = [
  {
    key: 'christmas',
    from: [12, 1],
    to: [12, 25],
    envelope: 'nest からクリスマスカードが届いています',
    title: 'メリークリスマス',
    en: 'Merry Christmas',
    lines: [
      '今年も nest を支えてくださり、ありがとうございました。',
      '巣箱の小鳥が、柊の輪をくぐって届けにまいりました。寒い日が続きますので、どうぞ暖かくして、良い年の瀬をお過ごしください。',
    ],
    from_name: 'nest 一同',
  },
  {
    key: 'nenga',
    from: [1, 1],
    to: [1, 15],
    envelope: 'nest から年賀状が届いています',
    title: 'あけましておめでとうございます',
    en: 'Happy New Year',
    lines: [
      '旧年中はたいへんお世話になりました。',
      '今年も、利用者さんとご家族の毎日を、職員みんなで支えてまいります。本年もどうぞよろしくお願いいたします。',
    ],
    from_name: 'nest 一同',
  },
  {
    key: 'valentine',
    from: [2, 1],
    to: [2, 14],
    envelope: 'nest からバレンタインのカードが届いています',
    title: 'いつも、ありがとうございます',
    en: 'With thanks',
    lines: [
      'チョコレートは画面からお渡しできませんので、温かいココアを一杯、絵に描きました。',
      'いつも nest を気にかけてくださり、ありがとうございます。まだ寒い日が続きます。どうぞ、ひと息ついてください。',
    ],
    from_name: 'nest 一同',
  },
];

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const ETO = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

export function isTayoriKey(value: unknown): value is TayoriKey {
  return typeof value === 'string' && (TAYORI_KEYS as readonly string[]).includes(value);
}

/** その年の干支（2027年は未） */
export function etoOfYear(year: number): string {
  return ETO[(((year - 4) % 12) + 12) % 12];
}

export interface TayoriToday {
  card: Tayori;
  /** 年賀状に書く年。例：「令和9年　元旦」 */
  nengaDate: string;
  /** 年賀状に押す干支の字 */
  eto: string;
}

/**
 * いま出す便り。preview に key を渡すと、期間に関わらずそのカードを返す（見え方を確かめる用）。
 * 年賀状の年は、12月に確かめる時は翌年にする。
 */
export function tayoriOf(now: Date, preview?: TayoriKey): TayoriToday | null {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const month = jst.getUTCMonth() + 1;
  const md = month * 100 + jst.getUTCDate();
  const card = preview
    ? TAYORI.find((t) => t.key === preview)
    : TAYORI.find((t) => md >= t.from[0] * 100 + t.from[1] && md <= t.to[0] * 100 + t.to[1]);
  if (!card) return null;
  const year = jst.getUTCFullYear() + (month >= 7 ? 1 : 0);
  return { card, nengaDate: `令和${year - 2018}年　元旦`, eto: etoOfYear(year) };
}
