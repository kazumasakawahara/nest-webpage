import { describe, expect, it } from 'vitest';
import {
  FUSEN_CAT_KEYS,
  FUSEN_CAT_LABELS,
  FUSEN_STAGE_KEYS,
  FUSEN_STAGE_LABELS,
  FUSEN_SVC_KEYS,
  FUSEN_SVC_LABELS,
  catCounts,
  dayLabel,
  issueLabel,
  pickTeaser,
  sortIssues,
  svcCounts,
} from '../../src/lib/fusen';

const d = (s: string) => new Date(`${s}T00:00:00Z`);

describe('issueLabel', () => {
  it('writes the month once when the week stays in one month', () => {
    expect(issueLabel(d('2026-12-14'), d('2026-12-21'))).toBe('2026年12月14日〜21日');
  });

  it('adds the month when the week crosses into the next month', () => {
    expect(issueLabel(d('2027-01-25'), d('2027-02-01'))).toBe('2027年1月25日〜2月1日');
  });

  it('adds the year when the week crosses the new year', () => {
    expect(issueLabel(d('2026-12-28'), d('2027-01-04'))).toBe('2026年12月28日〜2027年1月4日');
  });

  it('writes a single day when from and to are the same', () => {
    expect(issueLabel(d('2026-12-21'), d('2026-12-21'))).toBe('2026年12月21日');
  });
});

describe('dayLabel', () => {
  it('reads the date in UTC, so the build machine clock does not shift it', () => {
    expect(dayLabel(d('2026-12-21'))).toBe('2026年12月21日');
  });
});

describe('sortIssues', () => {
  it('puts the newest issue first and leaves the input untouched', () => {
    const input = [{ data: { to: d('2026-12-14') } }, { data: { to: d('2026-12-28') } }, { data: { to: d('2026-12-21') } }];
    const sorted = sortIssues(input);
    expect(sorted.map((i) => i.data.to.toISOString().slice(0, 10))).toEqual(['2026-12-28', '2026-12-21', '2026-12-14']);
    expect(input[0].data.to.toISOString().slice(0, 10)).toBe('2026-12-14');
  });
});

describe('catCounts / svcCounts', () => {
  it('counts notes per category in the fixed order and drops empty ones', () => {
    const counts = catCounts([{ cat: 'tokei' }, { cat: 'houshu' }, { cat: 'houshu' }]);
    expect(counts.map((c) => [c.key, c.count])).toEqual([
      ['houshu', 2],
      ['tokei', 1],
    ]);
  });

  it('counts a note under every service it is tagged with', () => {
    const counts = svcCounts([{ svc: ['gh', 'b'] }, { svc: ['b'] }]);
    expect(counts.map((s) => [s.key, s.count])).toEqual([
      ['gh', 1],
      ['b', 2],
    ]);
  });
});

describe('pickTeaser', () => {
  const notes = [
    { cat: 'houshu', id: 1 },
    { cat: 'houshu', id: 2 },
    { cat: 'kijun', id: 3 },
    { cat: 'houshu', id: 4 },
    { cat: 'tokei', id: 5 },
  ] as const;

  it('takes the first note of each category before repeating a category', () => {
    expect(pickTeaser([...notes], 3).map((n) => n.id)).toEqual([1, 3, 5]);
  });

  it('fills up with the remaining notes in their original order', () => {
    expect(pickTeaser([...notes], 4).map((n) => n.id)).toEqual([1, 3, 5, 2]);
  });

  it('returns every note when there are fewer than the limit', () => {
    expect(pickTeaser([...notes].slice(0, 2), 4).map((n) => n.id)).toEqual([1, 2]);
  });
});

describe('labels', () => {
  it('has a label for every category, stage and service', () => {
    for (const key of FUSEN_CAT_KEYS) expect(FUSEN_CAT_LABELS[key]).toBeTruthy();
    for (const key of FUSEN_STAGE_KEYS) expect(FUSEN_STAGE_LABELS[key]).toBeTruthy();
    for (const key of FUSEN_SVC_KEYS) expect(FUSEN_SVC_LABELS[key]).toBeTruthy();
  });
});
