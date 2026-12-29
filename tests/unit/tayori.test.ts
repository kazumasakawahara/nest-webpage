import { describe, expect, it } from 'vitest';
import { etoOfYear, isTayoriKey, tayoriOf, TAYORI } from '../../src/lib/tayori';

const jst = (s: string) => new Date(`${s}+09:00`);

describe('tayoriOf', () => {
  it('12月25日まではクリスマスカード、26日からは出ない', () => {
    expect(tayoriOf(jst('2026-12-23T12:00:00'))?.card.key).toBe('christmas');
    expect(tayoriOf(jst('2026-12-25T23:59:00'))?.card.key).toBe('christmas');
    expect(tayoriOf(jst('2026-12-26T00:00:00'))).toBeNull();
  });

  it('元日から1月15日までは年賀状。年と干支はその年のもの', () => {
    const t = tayoriOf(jst('2027-01-01T00:00:00'));
    expect(t?.card.key).toBe('nenga');
    expect(t?.nengaDate).toBe('令和9年　元旦');
    expect(t?.eto).toBe('未');
    expect(tayoriOf(jst('2027-01-16T00:00:00'))).toBeNull();
  });

  it('2月1日から14日まではバレンタイン', () => {
    expect(tayoriOf(jst('2027-02-14T20:00:00'))?.card.key).toBe('valentine');
    expect(tayoriOf(jst('2027-02-15T00:00:00'))).toBeNull();
  });

  it('見本で年賀状を12月に開くと、翌年の年と干支になる', () => {
    const t = tayoriOf(jst('2026-12-23T12:00:00'), 'nenga');
    expect(t?.nengaDate).toBe('令和9年　元旦');
    expect(t?.eto).toBe('未');
  });

  it('期間が重なるカードはない（どの日も1枚まで）', () => {
    for (let d = 0; d < 366; d++) {
      const day = new Date(Date.UTC(2028, 0, 1 + d, 3));
      const md = (day.getUTCMonth() + 1) * 100 + day.getUTCDate();
      const hits = TAYORI.filter((t) => md >= t.from[0] * 100 + t.from[1] && md <= t.to[0] * 100 + t.to[1]);
      expect(hits.length).toBeLessThanOrEqual(1);
    }
  });
});

describe('etoOfYear / isTayoriKey', () => {
  it('干支', () => {
    expect([2026, 2027, 2028, 2032].map(etoOfYear)).toEqual(['午', '未', '申', '子']);
  });
  it('決まった名前だけを通す', () => {
    expect(isTayoriKey('nenga')).toBe(true);
    expect(isTayoriKey('halloween')).toBe(false);
  });
});
