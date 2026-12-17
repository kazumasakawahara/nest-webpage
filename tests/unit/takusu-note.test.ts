import { describe, it, expect } from 'vitest';
import {
  THEMES, ALL_QUESTIONS, emptyNote, parseNote, isAnswered, answeredCount, nextUnanswered,
  toDiaryMarkdown, toBackupJson, fromBackupJson, type Note,
} from '~/lib/takusu-note';

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 10, 0).getTime();

function sample(): Note {
  const note = emptyNote();
  note.answers.q2 = { fact: '黙って下を向きます。\n続けると手をかみます。', thought: '手をかむ前に気づいてほしい', ts: at(2026, 12, 17) };
  note.answers.q8 = { fact: '通う場所は家から歩ける所にしました。', thought: '', ts: at(2026, 12, 18) };
  return note;
}

describe('問い', () => {
  it('5つのまとまりで11問、id は重ならない', () => {
    expect(THEMES).toHaveLength(5);
    expect(ALL_QUESTIONS).toHaveLength(11);
    expect(new Set(ALL_QUESTIONS.map((q) => q.id)).size).toBe(11);
  });
});

describe('書いた数と、次の問い', () => {
  it('空白だけの答えは書いたことにしない', () => {
    const note = emptyNote();
    note.answers.q1 = { fact: '  ', thought: '', ts: 1 };
    expect(isAnswered(note, 'q1')).toBe(false);
    expect(answeredCount(note)).toBe(0);
  });

  it('思ったことだけでも書いたことにする', () => {
    const note = emptyNote();
    note.answers.q1 = { fact: '', thought: '心配', ts: 1 };
    expect(isAnswered(note, 'q1')).toBe(true);
  });

  it('まだ書いていない最初の問いを返す。全部書けば null', () => {
    const note = sample();
    expect(nextUnanswered(note)?.id).toBe('q1');
    for (const q of ALL_QUESTIONS) note.answers[q.id] = { fact: 'あ', thought: '', ts: 1 };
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
    expect(note.answers.q2).toEqual({ fact: 'あ', thought: '', ts: 0 });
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
