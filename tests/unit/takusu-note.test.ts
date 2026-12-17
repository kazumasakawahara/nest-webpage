import { describe, it, expect } from 'vitest';
import {
  THEMES, ALL_QUESTIONS, emptyNote, parseNote, isAnswered, answeredCount, nextUnanswered,
  toDiaryMarkdown, toBackupJson, fromBackupJson, pruneEmpty, entriesOf, type Note,
} from '~/lib/takusu-note';

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 10, 0).getTime();

function sample(): Note {
  const note = emptyNote();
  note.answers.q2 = [{ fact: '黙って下を向きます。\n続けると手をかみます。', thought: '手をかむ前に気づいてほしい', ts: at(2026, 12, 17) }];
  note.answers.q8 = [{ fact: '通う場所は家から歩ける所にしました。', thought: '', ts: at(2026, 12, 18) }];
  return note;
}

describe('問い', () => {
  it('6つのまとまりで13問、id は重ならない', () => {
    expect(THEMES).toHaveLength(6);
    expect(ALL_QUESTIONS).toHaveLength(13);
    expect(new Set(ALL_QUESTIONS.map((q) => q.id)).size).toBe(13);
  });
});

describe('書いた数と、次の問い', () => {
  it('空白だけの答えは書いたことにしない', () => {
    const note = emptyNote();
    note.answers.q1 = [{ fact: '  ', thought: '', ts: 1 }];
    expect(isAnswered(note, 'q1')).toBe(false);
    expect(answeredCount(note)).toBe(0);
  });

  it('思ったことだけでも書いたことにする', () => {
    const note = emptyNote();
    note.answers.q1 = [{ fact: '', thought: '心配', ts: 1 }];
    expect(isAnswered(note, 'q1')).toBe(true);
  });

  it('まだ書いていない最初の問いを返す。全部書けば null', () => {
    const note = sample();
    expect(nextUnanswered(note)?.id).toBe('q1');
    for (const q of ALL_QUESTIONS) note.answers[q.id] = [{ fact: 'あ', thought: '', ts: 1 }];
    expect(nextUnanswered(note)).toBeNull();
  });
});

describe('バイブル用の書き出し（日記の書式）', () => {
  it('書いた日ごとに、あったこと・おもったことを分ける', () => {
    expect(toDiaryMarkdown(sample())).toBe(
      [
        '## 2026-12-17',
        '',
        '### あったこと',
        '- （「いや」「やめて」の表し方）黙って下を向きます。 続けると手をかみます。',
        '',
        '### おもったこと',
        '- （「いや」「やめて」の表し方）手をかむ前に気づいてほしい',
        '',
        '## 2026-12-18',
        '',
        '### あったこと',
        '- （親として決めたことと、その理由）通う場所は家から歩ける所にしました。',
        '',
        '### おもったこと',
        '- ',
        '',
      ].join('\n'),
    );
  });

  it('何も書いていなければ空', () => {
    expect(toDiaryMarkdown(emptyNote())).toBe('');
  });
});

describe('控え', () => {
  it('控えにして読み戻すと同じ内容になる', () => {
    const note = sample();
    note.childName = 'そら';
    note.writer = '母';
    expect(fromBackupJson(toBackupJson(note))).toEqual(note);
  });

  it('このノートの控えでないもの、壊れたものは null', () => {
    expect(fromBackupJson('{"app":"other","note":{}}')).toBeNull();
    expect(fromBackupJson('こわれた')).toBeNull();
  });

  it('知らない問いや、文字でない値は捨てる', () => {
    const note = parseNote({ childName: 5, answers: { q1: { fact: 3 }, zz: { fact: 'x' }, q2: { fact: 'あ' } } });
    expect(note.childName).toBe('');
    expect(Object.keys(note.answers)).toEqual(['q2']);
    expect(note.answers.q2).toEqual([{ fact: 'あ', thought: '', ts: 0 }]);
  });
});

describe('答えの欄の見出し', () => {
  it('どの問いにも、何を書くかが分かる見出しと手引きがある', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.answerLabel.length, q.id).toBeGreaterThan(3);
      expect(q.answerHint.length, q.id).toBeGreaterThan(3);
    }
    expect(new Set(ALL_QUESTIONS.map((q) => q.answerLabel)).size).toBe(ALL_QUESTIONS.length);
  });
});

describe('同じ問いに、いくつでも書ける', () => {
  const two = (): Note => {
    const note = emptyNote();
    note.answers.q9 = [
      { fact: '一人で出かけたがったが、付き添った。道を渡る時が心配だった。', thought: '', ts: at(2026, 12, 17) },
      { fact: '夜ふかしをしたがったが、寝かせた。次の日に崩れるから。', thought: '今は少し任せてもよいと思う', ts: at(2026, 12, 20) },
    ];
    return note;
  };

  it('何件書いても、書いた問いは1つと数える', () => {
    expect(answeredCount(two())).toBe(1);
    expect(entriesOf(two(), 'q9')).toHaveLength(2);
  });

  it('書き出しには全部が、書いた日ごとに載る', () => {
    const md = toDiaryMarkdown(two());
    expect(md).toContain('## 2026-12-17');
    expect(md).toContain('## 2026-12-20');
    expect(md.match(/本人の希望どおりにしなかったことと、その理由/g)).toHaveLength(3);
  });

  it('控えにして読み戻しても、件数と順番が変わらない', () => {
    expect(fromBackupJson(toBackupJson(two()))).toEqual(two());
  });

  it('1つの問いに1件だけだった頃の控えも読める', () => {
    const old = JSON.stringify({ app: 'takusu-note', version: 1, note: { answers: { q9: { fact: 'あ', thought: '', ts: 5 } } } });
    expect(fromBackupJson(old)?.answers.q9).toEqual([{ fact: 'あ', thought: '', ts: 5 }]);
  });

  it('空にした答えは取り除かれ、全部空なら問いごと消える', () => {
    const note = two();
    note.answers.q9[0].fact = ' ';
    pruneEmpty(note);
    expect(note.answers.q9).toHaveLength(1);
    note.answers.q9[0] = { fact: '', thought: '', ts: 1 };
    pruneEmpty(note);
    expect(note.answers.q9).toBeUndefined();
  });
});

import { PAGE, STYLE, bookletBlocks, wrapText, paginate, buildPdf } from '../../src/lib/takusu-pdf';

describe('冊子の PDF', () => {
  /** どの字も幅 10 とみなす物差し */
  const ruler = (s: string) => Array.from(s).length * 10;

  it('書いた問いだけを、まとまり・問い・答えの順に並べる', () => {
    const note = sample();
    note.childName = 'そら';
    note.writer = '母';
    const blocks = bookletBlocks(note);
    expect(blocks[0]).toEqual({ kind: 'title', text: 'そらさんのこと' });
    expect(blocks[1].text).toBe('親が書いた記録です（書いた人：母）');
    expect(blocks.filter((b) => b.kind === 'h2').map((b) => b.text)).toEqual(['気持ちの伝え方', '親が決めてきたこと']);
    expect(blocks.find((b) => b.kind === 'thought')?.text).toBe('親の思い：手をかむ前に気づいてほしい');
    expect(blocks[blocks.length - 1].kind).toBe('foot');
  });

  it('名前がなければ「わが子のこと」', () => {
    expect(bookletBlocks(sample())[0].text).toBe('わが子のこと');
  });

  it('幅で折り返し、改行は残す。句読点は行の頭に置かない', () => {
    expect(wrapText('あいうえおかきくけこ', 50, ruler)).toEqual(['あいうえお', 'かきくけこ']);
    expect(wrapText('あいうえお、かきく', 50, ruler)).toEqual(['あいうえお、', 'かきく']);
    expect(wrapText('一行目\n\n三行目', 500, ruler)).toEqual(['一行目', '', '三行目']);
    expect(wrapText('あいうえ「かきく」', 50, ruler)).toEqual(['あいうえ', '「かきく」']);
  });

  it('長い答えは次のページへ続き、見出しをページの終わりに残さない', () => {
    const note = emptyNote();
    note.answers.q1 = [{ fact: Array.from({ length: 45 }, (_, i) => `${i + 1}行目`).join('\n'), thought: '', ts: 0 }];
    note.answers.q4 = [{ fact: '写真で見せる', thought: '', ts: 0 }];
    const pages = paginate(bookletBlocks(note), () => ruler);
    expect(pages.length).toBeGreaterThan(1);
    const bottom = PAGE.height - PAGE.marginBottom;
    for (const page of pages) {
      for (const line of page) expect(line.y + STYLE[line.kind].lineHeight).toBeLessThanOrEqual(bottom);
      const last = page[page.length - 1];
      expect(['h2', 'h3']).not.toContain(last.kind);
    }
    const all = pages.flat().filter((l) => l.kind === 'body').map((l) => l.text);
    expect(all).toContain('45行目');
    expect(all).toContain('写真で見せる');
  });

  it('PDF は、ページの数と、絵の置き場所の表が合っている', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const pdf = buildPdf([jpeg, jpeg], 1240, 1754);
    const text = new TextDecoder('latin1').decode(pdf);
    expect(text.startsWith('%PDF-1.4')).toBe(true);
    expect(text.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(text).toContain('/Count 2');
    // 表（xref）に書いた位置に、その番号のものが本当にある
    const xref = Number(text.match(/startxref\n(\d+)/)![1]);
    expect(text.slice(xref, xref + 4)).toBe('xref');
    const rows = text.slice(xref).split('\n').slice(3, 3 + 8);
    rows.forEach((row, i) => {
      const at = Number(row.slice(0, 10));
      expect(text.slice(at, at + `${i + 1} 0 obj`.length)).toBe(`${i + 1} 0 obj`);
    });
  });
});
