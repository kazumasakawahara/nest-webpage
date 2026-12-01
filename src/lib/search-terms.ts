// サイト内検索に入れられたことばから、助詞や「です・ます」などを取りのぞく。
//
// Pagefind は日本語を単語に区切って探すので、「体の権利」と入れると「の」まで探して、
// ページ中の「の」すべてに印を付けてしまう。ここで先に「体 権利」に直してから Pagefind に渡す。
//
// 品詞を正確に見分ける辞書（形態素解析）は数MBあり、検索のためだけに読み込ませるには重い。
// そこでブラウザに備わっている単語区切り（Intl.Segmenter）と、助詞・助動詞の一覧で見分けている。
// ひらがなだけが続くことば（ひきこもり、きまちや 等）は区切りが当てにならないので、
// 「確かに1つの語だ」と言える語の直後にある助詞だけを外す。迷うときは残す。

/** 1文字の助詞 */
const PARTICLES = new Set(['の', 'は', 'が', 'を', 'に', 'へ', 'と', 'で', 'も', 'や', 'か']);

/** 2文字以上の助詞・助動詞・形式的な語 */
const FUNCTION_WORDS = new Set([
  'から', 'まで', 'より', 'など', 'では', 'には', 'とは', 'にも', 'への', 'との', 'での',
  'について', 'に関して', 'に関する', 'による', 'によって', 'として', 'という', 'といった', 'とか',
  'だけ', 'ほど', 'くらい', 'ぐらい', 'ばかり',
  'です', 'ます', 'でした', 'ました', 'ません', 'ですか', 'ますか', 'でしょう', 'でしょうか',
  'たい', 'たく', 'する', 'した', 'して', 'している', 'したい', 'される', 'できる', 'できます',
  'ください', '下さい', 'ある', 'あり', 'あります', 'いる', 'います', 'こと',
]);

/** 文の終わりの「〜はありますか」「〜します」「〜したいです」など */
const POLITE_ENDING =
  /(?:(?:が|は|って|も)?(?:あり|い|でき|なり)|し)?(?:たい)?(?:ます|ました|ません|です|でした|でしょう)か?$/u;

const HIRAGANA_ONLY = /^[ぁ-ゖゝゞー]+$/u;
const ENDS_WITH_KANJI = /[㐀-鿿々]$/u;

type WordSegmenter = { segment(input: string): Iterable<{ segment: string; isWordLike?: boolean }> };

function makeSegmenter(): WordSegmenter | null {
  const S = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: 'word' }) => WordSegmenter })
    .Segmenter;
  return S ? new S('ja', { granularity: 'word' }) : null;
}

function stripChunk(chunk: string, segmenter: WordSegmenter): string {
  const body = chunk.replace(/[。．.？?！!]+$/u, '');
  const trimmed = body.replace(POLITE_ENDING, '');
  const source = trimmed || body;

  let out = '';
  // 直前までが「確かに1つの語（とそれに続く助詞）」と言えるか
  let anchored = false;
  let prev = '';
  for (const { segment, isWordLike } of segmenter.segment(source)) {
    if (isWordLike === false) {
      out += ' ';
      anchored = false;
      prev = '';
      continue;
    }
    const hiragana = HIRAGANA_ONLY.test(segment);
    const isStop = hiragana && (PARTICLES.has(segment) || FUNCTION_WORDS.has(segment));
    if (isStop && anchored) {
      out += ' ';
      continue; // anchored のまま（助詞が続く「とは」「には」など）
    }
    out += segment;
    if (!hiragana) anchored = true;
    else if (segment.length >= 3) anchored = true;
    else anchored = anchored && ENDS_WITH_KANJI.test(prev); // 送りがな（入り・知り）は語の続き
    prev = segment;
  }
  return out;
}

/**
 * 検索に使うことばを返す。助詞などを外した語を空白でつなぐ。
 * 何も残らないとき、単語区切りが使えないブラウザのときは、入れられたことばをそのまま返す。
 */
export function contentWords(term: string): string {
  const normalized = term.normalize('NFKC').replace(/\s+/gu, ' ').trim();
  if (!normalized) return normalized;
  const segmenter = makeSegmenter();
  if (!segmenter) return normalized;

  const words = normalized
    .split(' ')
    .map((chunk) => stripChunk(chunk, segmenter))
    .join(' ')
    .replace(/\s+/gu, ' ')
    .trim();
  return words || normalized;
}
