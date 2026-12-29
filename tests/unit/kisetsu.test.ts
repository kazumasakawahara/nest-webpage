import { describe, expect, it } from 'vitest';
import { greetingOfHour, isSeason, kisetsuOf, seasonOfMonth } from '../../src/lib/kisetsu';

describe('seasonOfMonth', () => {
  it('月から季節が決まる', () => {
    expect([1, 2, 3, 5, 6, 8, 9, 11, 12].map(seasonOfMonth)).toEqual([
      'fuyu', 'fuyu', 'haru', 'haru', 'natsu', 'natsu', 'aki', 'aki', 'fuyu',
    ]);
  });
});

describe('greetingOfHour', () => {
  it('時刻であいさつが変わる', () => {
    expect(greetingOfHour(4)).toBe('こんばんは');
    expect(greetingOfHour(5)).toBe('おはようございます');
    expect(greetingOfHour(10)).toBe('こんにちは');
    expect(greetingOfHour(17)).toBe('こんにちは');
    expect(greetingOfHour(18)).toBe('こんばんは');
  });
});

describe('kisetsuOf', () => {
  it('日本時間で月と時刻を読む（UTC の大みそか 15 時は、日本の元日 0 時）', () => {
    const k = kisetsuOf(new Date('2026-12-31T15:00:00Z'));
    expect(k.season).toBe('fuyu');
    expect(k.label).toBe('1月　睦月');
    expect(k.greeting).toBe('こんばんは');
  });

  it('12月の昼は冬で「こんにちは」', () => {
    const k = kisetsuOf(new Date('2026-12-23T03:00:00Z'));
    expect(k).toMatchObject({ season: 'fuyu', label: '12月　師走', greeting: 'こんにちは' });
  });

  it('見本でほかの季節を指定すると、その季節の月の一言になる', () => {
    const k = kisetsuOf(new Date('2026-12-23T03:00:00Z'), 'haru');
    expect(k.season).toBe('haru');
    expect(k.label).toBe('4月　卯月');
  });

  it('見本でいまと同じ季節を指定しても、いまの月のまま', () => {
    expect(kisetsuOf(new Date('2027-01-10T03:00:00Z'), 'fuyu').label).toBe('1月　睦月');
  });
});

describe('isSeason', () => {
  it('決まった4つだけを通す', () => {
    expect(isSeason('aki')).toBe(true);
    expect(isSeason('tsuyu')).toBe(false);
    expect(isSeason(null)).toBe(false);
  });
});
