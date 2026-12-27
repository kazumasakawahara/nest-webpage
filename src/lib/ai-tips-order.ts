// 教えてAIさんの「読む順」。一覧ページ（棚・特集の並び）と、記事ページ末尾の「前の記事／次の記事」が
// 同じ順番を使うように、並べ方はここ一か所に置く。

import { FEATURE_NAMES } from './ai-tips-new';

interface TipLike {
  id: string;
  data: { date: Date; kind?: string; series?: string[] };
}

// あんしん編（読む順＝古い順。土台→守りの順に積み上がる）
// 読む順は記事本文の「前回」のつながりに合わせて明示する（日付・ファイル名順だと①②が逆になる）
const ANSHIN_ORDER = [
  '2026-07-20-not-scary-anatomy-of-fear',
  '2026-07-20-not-difficult-just-talk',
  '2026-07-28-ai-confidently-wrong',
  '2026-07-28-ai-privacy-line',
  '2026-07-28-ai-scam-shield',
  '2026-08-07-ai-free-vs-paid',
];

// 特集・Googleの道具箱（読む順＝道具の順。日付順ではないので明示）
const GOOGLE_ORDER = [
  '2026-07-10-gemini-canvas',
  '2026-07-10-notebooklm-slides',
  '2026-07-12-notebooklm-custom-instructions',
  '2026-07-19-ai-keys-calendar-mail',
  '2026-08-23-google-1-drive-hands',
  '2026-08-23-google-2-gem-studio',
  '2026-09-24-google-3-notebook-desk',
];

// 特集・AIさんの全体像（読む順＝総論 → Claude → ChatGPT・Codex → Gemini・Antigravity。ファイル名順ではないので明示）
const ZENTAIZO_ORDER = [
  '2026-12-27-zentaizo-soron',
  '2026-12-27-zentaizo-claude',
  '2026-12-27-zentaizo-chatgpt',
  '2026-12-27-zentaizo-gemini-antigravity',
];

const rankIn = (order: string[]) => (e: { id: string }) => {
  const i = order.indexOf(e.id);
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};
const anshinRank = rankIn(ANSHIN_ORDER);
const googleRank = rankIn(GOOGLE_ORDER);
const zentaizoRank = rankIn(ZENTAIZO_ORDER);

/**
 * 同じ日に何本も出した特集の、読む順。新しい順に並べる所（ページ上部の案内・一覧の新着・RSS）で、
 * 日付が同じ記事どうしの順番を決めるのに使う。読む順の指定がない記事はどれも同じ値で、並びは変わらない
 */
export const sameDayRank = zentaizoRank;

const byId = (a: TipLike, b: TipLike) => a.id.localeCompare(b.id);
const byDateAsc = (a: TipLike, b: TipLike) => a.data.date.getTime() - b.data.date.getTime() || b.id.localeCompare(a.id);
const byDateDesc = (a: TipLike, b: TipLike) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id);

// 特集コーナーの所属判定：特集専属（kind===特集名）か、棚に残したままの併載（series に特集名）
const inFeature = (id: string) => (e: TipLike) => e.data.kind === id || (e.data.series ?? []).includes(id);

/** 一覧ページに並べる棚・特集ごとの記事（下書きを除いた all を渡す） */
export function aiTipsShelves<T extends TipLike>(all: T[]) {
  // 特集・撮るだけじゃ、もったいない：番外編（スラッグに kiroku-ex- を含む）は「全N回」に数えず、本編の後ろに並べる
  const kirokuAll = all.filter(inFeature('kiroku')).sort(byId);
  return {
    anshinItems: all
      .filter((e) => e.data.kind === 'anshin')
      .sort((a, b) => anshinRank(a) - anshinRank(b) || a.data.date.getTime() - b.data.date.getTime() || byId(a, b)),
    // 便利ワザ編（kind未指定。新しい順）
    wazaItems: all.filter((e) => !e.data.kind).sort(byDateDesc),
    // 以下の特集は、断りがなければファイル名の順＝読む順
    douguItems: all.filter(inFeature('dougu')).sort(byId),
    haiyuItems: all.filter(inFeature('haiyu')).sort(byId),
    googleItems: all.filter(inFeature('google')).sort((a, b) => googleRank(a) - googleRank(b) || byId(a, b)),
    asobiItems: all.filter(inFeature('asobi')).sort(byId),
    genkoItems: all.filter(inFeature('genko')).sort(byId),
    ronbunItems: all.filter(inFeature('ronbun')).sort(byId),
    oshieruItems: all.filter(inFeature('oshieru')).sort(byId),
    kirokuItems: kirokuAll.filter((e) => !e.id.includes('kiroku-ex-')),
    kirokuExtras: kirokuAll.filter((e) => e.id.includes('kiroku-ex-')),
    // 常設型。ファイル名の連番順＝その1、その2…。「全N回」とは数えない
    onegaiItems: all.filter(inFeature('onegai')).sort(byId),
    zentaizoItems: all.filter(inFeature('zentaizo')).sort((a, b) => zentaizoRank(a) - zentaizoRank(b) || byId(a, b)),
    // 相棒編：読みもの＋連載本編（ファイル名の連番順）＋実践編（日付順）
    aibouIntro: all.find((e) => e.data.kind === 'aibou'),
    seriesItems: all.filter((e) => e.data.kind === 'series').sort(byId),
    practiceItems: all.filter((e) => e.data.kind === 'practice').sort(byDateAsc),
  };
}

export interface TipNeighbors<T> {
  /** どの並びの前後か（例：特集「Googleの道具箱」、あんしん編） */
  label: string;
  prev?: T;
  next?: T;
}

/**
 * 記事ページの末尾に出す「前の記事／次の記事」。
 * 特集に入っている記事はその特集の前後、入っていなければ同じ棚の前後を返す。
 * 複数の特集に入っている記事は、専属の特集（kind）→ series に書いた順で最初のものを使う。
 */
export function tipNeighbors<T extends TipLike>(all: T[], item: T): TipNeighbors<T> | undefined {
  const s = aiTipsShelves(all);
  const features: Record<string, T[]> = {
    dougu: s.douguItems,
    haiyu: s.haiyuItems,
    google: s.googleItems,
    asobi: s.asobiItems,
    genko: s.genkoItems,
    ronbun: s.ronbunItems,
    oshieru: s.oshieruItems,
    kiroku: [...s.kirokuItems, ...s.kirokuExtras],
    onegai: s.onegaiItems,
    zentaizo: s.zentaizoItems,
  };
  const featureIds = [item.data.kind, ...(item.data.series ?? [])].filter(
    // まだ1本しかない特集は前後が無いので、棚の前後に回す
    (id): id is string => id !== undefined && id in features && features[id].length > 1,
  );

  let label: string;
  let items: T[];
  if (featureIds.length > 0) {
    label = `特集「${FEATURE_NAMES[featureIds[0]]}」`;
    items = features[featureIds[0]];
  } else if (item.data.kind === 'anshin') {
    label = 'あんしん編';
    items = s.anshinItems;
  } else if (item.data.kind) {
    label = '相棒編';
    items = [...(s.aibouIntro ? [s.aibouIntro] : []), ...s.seriesItems, ...s.practiceItems];
  } else {
    // 便利ワザ編は読みきり。一覧と同じ新しい順で、隣の記事を出す
    label = '便利ワザ編';
    items = s.wazaItems;
  }

  const i = items.findIndex((e) => e.id === item.id);
  if (i === -1) return undefined;
  const prev = items[i - 1];
  const next = items[i + 1];
  if (!prev && !next) return undefined;
  return { label, prev, next };
}
