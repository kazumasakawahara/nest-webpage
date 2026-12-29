// 意思決定支援ページ（/sudachi/decision-support/）の概要動画。
// いちばん上の1本が、ページの「概要」の欄に出る。入れ替えたあとも、前の動画は
// 「研修会などで使える動画」の欄に残り、ダウンロードできる。
// 新しい動画を足すときは、この配列のいちばん上に1つ足す（手順は scripts/decision-support-douga/README.md）。

export interface OverviewVideo {
  /** ダウンロードしたときのファイル名（拡張子なし） */
  slug: string;
  title: string;
  /** 公開した日（YYYY-MM-DD） */
  date: string;
  /** public/ からの場所 */
  file: string;
  poster: string;
  /** 「6分12秒」のような長さ */
  length: string;
  /** おおよその容量（MB） */
  sizeMB: number;
  /** どんな話かを一言で */
  summary: string;
  /** 章の頭出し（秒） */
  chapters: { t: number; label: string }[];
}

export const overviewVideos: OverviewVideo[] = [
  {
    slug: 'nest-kimeru-wo-honnin-no-te-ni',
    title: '「決める」を、本人の手に',
    date: '2026-12-23',
    file: '/videos/decision-support/gaiyou.mp4',
    poster: '/videos/decision-support/gaiyou-poster.jpg',
    length: '6分12秒',
    sizeMB: 18,
    summary:
      '朝のシャツ選びの場面から、「決めてあげる」と「決めるのを支える」の違い、決める力の育ち方、親が知っていることを次の人へ渡す大切さをたどります。',
    chapters: [
      { t: 0, label: 'はじめから' },
      { t: 44, label: '第1章　「決めてあげる」と「決めるのを支える」' },
      { t: 124.6, label: '第2章　決める力は、使った分だけ育つ' },
      { t: 260.6, label: '第3章　親が知っていることを、次の人へ' },
    ],
  },
];

/** いまページの概要の欄に出す動画 */
export const currentOverviewVideo = overviewVideos[0];
