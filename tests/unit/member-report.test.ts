import { describe, expect, it } from 'vitest';
import { REPORT_YEARS, pickYearNews, yen } from '../../src/lib/member-report';

const item = (id: string, date: string, tag: string, draft = false, eventDate?: string) => ({
  id,
  data: { title: id, date: new Date(date), tag, draft, eventDate: eventDate ? new Date(eventDate) : undefined },
});

describe('活動報告', () => {
  it('金額を円で読みやすく書く', () => {
    expect(yen(510079)).toBe('510,079円');
  });

  it('令和7年度の会費と寄付は、活動計算書の数字と同じ', () => {
    expect(REPORT_YEARS[0].fees).toBe(183000);
    expect(REPORT_YEARS[0].donations).toBe(510079);
  });

  it('過去1年の催しと事業所の記事だけを、新しい順に選ぶ', () => {
    const now = new Date('2026-12-30T00:00:00Z');
    const picked = pickYearNews(
      [
        item('furui', '2025-11-01', 'イベント'),
        item('oshirase', '2026-10-01', 'お知らせ'),
        item('shitagaki', '2026-11-01', '事業所', true),
        item('a', '2026-06-01', 'イベント'),
        item('b', '2026-12-07', '事業所'),
        item('mirai', '2027-01-10', 'イベント'),
        item('kokuchi', '2026-09-02', 'イベント', false, '2026-10-17'),
      ],
      now,
    );
    expect(picked.map((p) => p.id)).toEqual(['b', 'a']);
  });

  it('本数を絞る', () => {
    const now = new Date('2026-12-30T00:00:00Z');
    const many = Array.from({ length: 12 }, (_, i) => item(`n${i}`, `2026-${String(i + 1).padStart(2, '0')}-05`, 'イベント'));
    expect(pickYearNews(many, now, 8)).toHaveLength(8);
  });
});
