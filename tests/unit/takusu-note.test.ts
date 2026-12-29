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

import { MOSHIMO } from '../../src/lib/moshimo-note';
import { TAKUSU } from '../../src/lib/takusu-note';

describe('もしもの時のノート', () => {
  const qs = MOSHIMO.themes.flatMap((t) => t.questions);

  it('6つのまとまりで18問。id は重ならず、わが子を託すノートとも重ならない', () => {
    expect(MOSHIMO.themes).toHaveLength(6);
    expect(qs).toHaveLength(18);
    const ids = new Set(qs.map((q) => q.id));
    expect(ids.size).toBe(18);
    for (const q of ALL_QUESTIONS) expect(ids.has(q.id)).toBe(false);
    expect(MOSHIMO.storeKey).not.toBe(TAKUSU.storeKey);
  });

  it('1枚にするまとまり（最初の1日）が実際にある', () => {
    expect(MOSHIMO.themes.some((t) => t.key === MOSHIMO.quick?.themeKey)).toBe(true);
  });

  it('保存用のファイルは、もう1冊のノートでは読み込めない', () => {
    const note = emptyNote();
    note.writer = '母';
    note.answers.m2 = [{ fact: 'まず妹に来てもらう', thought: '', ts: 1 }];
    const file = toBackupJson(note, MOSHIMO);
    expect(fromBackupJson(file, MOSHIMO)?.answers.m2?.[0].fact).toBe('まず妹に来てもらう');
    expect(fromBackupJson(file)).toBeNull();
    expect(fromBackupJson(toBackupJson(sample()), MOSHIMO)).toBeNull();
  });

  it('次の問いと冊子は、このノートの問いで組む', () => {
    const note = emptyNote();
    note.writer = '花子';
    note.answers.m1 = [{ fact: '長女', thought: '', ts: 0 }];
    note.answers.m9 = [{ fact: '地元の銀行', thought: '通帳はたんす', ts: 0 }];
    expect(nextUnanswered(note, MOSHIMO)?.id).toBe('m2');
    const all = bookletBlocks(note, MOSHIMO);
    expect(all[0].text).toBe('もしもの時のノート');
    expect(all[1].text).toBe('花子が、自分のことを書きました');
    expect(all.filter((b) => b.kind === 'h2').map((b) => b.text)).toEqual(['最初の1日', '手続きの手がかり']);
    expect(all.find((b) => b.kind === 'thought')?.text).toBe('補足：通帳はたんす');
    const one = bookletBlocks(note, MOSHIMO, { themeKey: 'saisho', title: 'もしもの時、最初の1日' });
    expect(one[0].text).toBe('もしもの時、最初の1日');
    expect(one.filter((b) => b.kind === 'h2').map((b) => b.text)).toEqual(['最初の1日']);
  });
});

import { hasContent, photoIdsOf, photosFromBackup } from '../../src/lib/takusu-note';
import { fitPhoto, PHOTO_MAX } from '../../src/lib/takusu-pdf';

describe('写真', () => {
  const withPhoto = (): Note => {
    const note = emptyNote();
    note.answers.m5 = [{ fact: '', thought: '', ts: 5, photos: ['p1', 'p2'] }];
    note.answers.m1 = [{ fact: '長女', thought: '', ts: 1 }];
    return note;
  };

  it('写真だけの答えも、書いたことにする。読み直しても写真の番号が残る', () => {
    const note = withPhoto();
    expect(hasContent(note.answers.m5[0])).toBe(true);
    pruneEmpty(note);
    expect(note.answers.m5).toHaveLength(1);
    expect(photoIdsOf(note).sort()).toEqual(['p1', 'p2']);
    const again = parseNote(JSON.parse(JSON.stringify(note)), MOSHIMO);
    expect(again.answers.m5[0].photos).toEqual(['p1', 'p2']);
    expect(again.answers.m1[0].photos).toBeUndefined();
  });

  it('保存用のファイルに写真を入れて、取り出せる。絵でないものは受け取らない', () => {
    const file = toBackupJson(withPhoto(), MOSHIMO, { p1: 'data:image/jpeg;base64,AAAA', p2: 'javascript:alert(1)' });
    expect(photosFromBackup(file, MOSHIMO)).toEqual({ p1: 'data:image/jpeg;base64,AAAA' });
    expect(photosFromBackup(file)).toEqual({});
    expect(fromBackupJson(file, MOSHIMO)?.answers.m5[0].photos).toEqual(['p1', 'p2']);
  });

  it('冊子では、文の次に写真を置く。大きい写真は上限に収め、読めない写真は飛ばす', () => {
    const note = withPhoto();
    note.answers.m5[0].fact = '内科は駅前の医院';
    const blocks = bookletBlocks(note, MOSHIMO);
    const i = blocks.findIndex((b) => b.text === '内科は駅前の医院');
    expect(blocks.slice(i + 1, i + 3)).toEqual([{ kind: 'photo', text: 'p1' }, { kind: 'photo', text: 'p2' }]);
    expect(fitPhoto(1400, 1050)).toEqual({ width: 560, height: 420 });
    expect(fitPhoto(1050, 1400).height).toBe(PHOTO_MAX.height);
    expect(fitPhoto(200, 100)).toEqual({ width: 200, height: 100 });
    const pages = paginate(blocks, () => (s: string) => Array.from(s).length * 10, (id) => (id === 'p1' ? 400 : 0));
    const photos = pages.flat().filter((l) => l.kind === 'photo');
    expect(photos.map((l) => l.text)).toEqual(['p1']);
    expect(photos[0].height).toBe(400);
  });
});
