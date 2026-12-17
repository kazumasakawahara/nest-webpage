/**
 * わが子を託すノートの冊子を、スマホの中だけで PDF にする。
 *
 * 文字はスマホに入っている書体でキャンバスに描き、1ページを1枚の絵（JPEG）にして
 * PDF に綴じる。日本語の書体を取り寄せずに済むので、通信もしないし、待たせない。
 * そのかわり PDF の中の文字は選べない（渡して読んでもらうための冊子と割り切っている）。
 *
 * ここにあるのは、画面に頼らず確かめられる部分（中身の並べ方・行の折り返し・
 * ページの分け方・PDF の組み立て）。キャンバスに描くところは画面の側にある。
 */
import { THEMES, isAnswered, fmtDateJa, type Note } from './takusu-note';

export type LineKind = 'title' | 'meta' | 'h2' | 'h3' | 'body' | 'thought' | 'when' | 'foot';

/** 冊子に出す、ひとかたまりの文 */
export interface Block {
  kind: LineKind;
  text: string;
}

/** 書体の大きさと行の高さ（A4 を横 1240 の点で描く時の値） */
export const PAGE = { width: 1240, height: 1754, marginX: 110, marginTop: 120, marginBottom: 130 } as const;

export const STYLE: Record<LineKind, { size: number; lineHeight: number; bold: boolean; before: number; indent: number }> = {
  title: { size: 46, lineHeight: 64, bold: true, before: 0, indent: 0 },
  meta: { size: 24, lineHeight: 38, bold: false, before: 6, indent: 0 },
  h2: { size: 34, lineHeight: 50, bold: true, before: 46, indent: 0 },
  h3: { size: 27, lineHeight: 42, bold: true, before: 26, indent: 0 },
  body: { size: 28, lineHeight: 48, bold: false, before: 8, indent: 0 },
  thought: { size: 26, lineHeight: 44, bold: false, before: 10, indent: 26 },
  when: { size: 21, lineHeight: 34, bold: false, before: 6, indent: 0 },
  foot: { size: 21, lineHeight: 36, bold: false, before: 44, indent: 0 },
};

/** 冊子の中身を、上から順に並べる。画面の「書いたものを見る」と同じ内容 */
export function bookletBlocks(note: Note): Block[] {
  const name = note.childName.trim();
  const writer = note.writer.trim();
  const out: Block[] = [
    { kind: 'title', text: name ? `${name}さんのこと` : 'わが子のこと' },
    { kind: 'meta', text: `親が書いた記録です${writer ? `（書いた人：${writer}）` : ''}` },
  ];
  for (const t of THEMES) {
    const qs = t.questions.filter((q) => isAnswered(note, q.id));
    if (!qs.length) continue;
    out.push({ kind: 'h2', text: t.title });
    for (const q of qs) {
      out.push({ kind: 'h3', text: q.short });
      for (const a of note.answers[q.id] ?? []) {
        if (a.fact.trim()) out.push({ kind: 'body', text: a.fact.trim() });
        if (a.thought.trim()) out.push({ kind: 'thought', text: `親の思い：${a.thought.trim()}` });
        const when = `${a.ts ? `${fmtDateJa(a.ts)}に記入` : ''}${writer ? `（${writer}）` : ''}`;
        if (when) out.push({ kind: 'when', text: when });
      }
    }
  }
  out.push({
    kind: 'foot',
    text: '書いた日の様子です。本人は変わっていきます。今の気持ちは、いつも本人に確かめてください。「親の思い」は親の受けとめで、本人の事実とは分けて書いてあります。',
  });
  return out;
}

/** 行の頭に来てはいけない字（前の行の終わりにぶら下げる） */
const NO_HEAD = '、。，．・：；？！）」』】〕〉》ー々ゃゅょっャュョッぁぃぅぇぉァィゥェォ)]}!?,.';
/** 行の終わりに来てはいけない字（次の行へ送る） */
const NO_TAIL = '（「『【〔〈《([{';

/**
 * 文を、幅に収まる行に分ける。改行はそのまま行の区切りにする。
 * measure は、文字列の幅を返す関数（画面ではキャンバスの measureText）。
 */
export function wrapText(text: string, maxWidth: number, measure: (s: string) => number): string[] {
  const lines: string[] = [];
  for (const para of text.replace(/\r\n?/g, '\n').split('\n')) {
    const chars = Array.from(para);
    let line = '';
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (line !== '' && measure(line + ch) > maxWidth && !NO_HEAD.includes(ch)) {
        // 行の終わりに開きかっこが残るなら、それも次の行へ送る
        let carry = '';
        const last = Array.from(line).pop()!;
        if (NO_TAIL.includes(last) && line.length > last.length) {
          carry = last;
          line = line.slice(0, -last.length);
        }
        lines.push(line);
        line = carry + ch;
      } else {
        line += ch;
      }
    }
    lines.push(line);
  }
  return lines;
}

/** ページに置く1行 */
export interface PlacedLine {
  kind: LineKind;
  text: string;
  /** 行の上端（ページの上からの距離） */
  y: number;
  /** かたまりの最初の行か（見出しの線や、囲みの上の余白に使う） */
  first: boolean;
}

/**
 * 行をページに割り振る。見出しがページの終わりに取り残されないよう、
 * 見出しの後に本文が2行入らない時は、見出しごと次のページへ送る。
 */
export function paginate(
  blocks: Block[],
  measureFor: (kind: LineKind) => (s: string) => number,
): PlacedLine[][] {
  const bottom = PAGE.height - PAGE.marginBottom;
  const pages: PlacedLine[][] = [[]];
  let y: number = PAGE.marginTop;

  const newPage = () => {
    pages.push([]);
    y = PAGE.marginTop;
  };

  for (let b = 0; b < blocks.length; b++) {
    const block = blocks[b];
    const st = STYLE[block.kind];
    const width = PAGE.width - PAGE.marginX * 2 - st.indent * 2;
    const lines = wrapText(block.text, width, measureFor(block.kind));
    const atTop = pages[pages.length - 1].length === 0;
    let before = atTop ? 0 : st.before;
    // 同じ問いの2つ目の答えは、前の答えから少し離す
    if (!atTop && b > 0 && blocks[b - 1].kind === 'when' && (block.kind === 'body' || block.kind === 'thought')) before = 26;

    if (block.kind === 'h2' || block.kind === 'h3') {
      // 見出しと、その後に続く見出し・本文2行ぶんの高さが残っていなければ、次のページへ
      let need = before + lines.length * st.lineHeight;
      for (let n = b + 1; n < blocks.length && (blocks[n].kind === 'h2' || blocks[n].kind === 'h3'); n++) {
        need += STYLE[blocks[n].kind].before + STYLE[blocks[n].kind].lineHeight;
      }
      need += STYLE.body.before + STYLE.body.lineHeight * 2;
      if (!atTop && y + need > bottom) {
        newPage();
        before = 0;
      }
    }

    y += before;
    lines.forEach((text, i) => {
      if (y + st.lineHeight > bottom) newPage();
      pages[pages.length - 1].push({ kind: block.kind, text, y, first: i === 0 });
      y += st.lineHeight;
    });
  }
  return pages;
}

const enc = new TextEncoder();

/**
 * JPEG の絵を1ページに1枚ずつ貼った PDF を組み立てる（A4 縦）。
 * jpegs は各ページの JPEG、pxWidth・pxHeight はその絵の点の数。
 */
export function buildPdf(jpegs: Uint8Array[], pxWidth: number, pxHeight: number): Uint8Array {
  const W = 595.28;
  const H = 841.89;
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (chunk: string | Uint8Array) => {
    const bytes = typeof chunk === 'string' ? enc.encode(chunk) : chunk;
    parts.push(bytes);
    length += bytes.length;
  };
  const obj = (n: number, body: string) => {
    offsets[n] = length;
    push(`${n} 0 obj\n${body}\nendobj\n`);
  };

  push('%PDF-1.4\n');
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a])); // 中身が文字だけでないことを示す行

  // 1: 目録、2: ページの束、その後は1ページにつき3つ（ページ・描く指示・絵）
  const pageIds = jpegs.map((_, i) => 3 + i * 3);
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Count ${jpegs.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] >>`);

  jpegs.forEach((jpeg, i) => {
    const page = 3 + i * 3;
    const content = page + 1;
    const image = page + 2;
    obj(page, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${image} 0 R >> >> /Contents ${content} 0 R >>`);
    const draw = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
    obj(content, `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
    offsets[image] = length;
    push(`${image} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pxWidth} /Height ${pxHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
    push(jpeg);
    push('\nendstream\nendobj\n');
  });

  const count = 3 + jpegs.length * 3;
  const xref = length;
  push(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let n = 1; n < count; n++) push(`${String(offsets[n]).padStart(10, '0')} 00000 n \n`);
  push(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const out = new Uint8Array(length);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}
