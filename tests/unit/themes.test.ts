import { describe, expect, it } from 'vitest';
import { pickRelated, type ThemedEntry } from '../../src/lib/themes';

const entry = (url: string, date: string, themes: ThemedEntry['themes']): ThemedEntry => ({
  url,
  title: url,
  corner: 'トピック',
  date: new Date(date),
  themes,
});

describe('pickRelated', () => {
  const all = [
    entry('/a/', '2026-09-01', ['kouken', 'oyanakiato', 'kenri']),
    entry('/b/', '2026-10-01', ['oyanakiato']),
    entry('/c/', '2026-11-01', ['houshu']),
    entry('/d/', '2026-11-10', ['kenri', 'oyanakiato']),
    entry('/e/', '2026-11-20', ['oyanakiato']),
  ];

  it('excludes the current article and articles with no shared theme', () => {
    const urls = pickRelated(all[0], all).map((e) => e.url);
    expect(urls).not.toContain('/a/');
    expect(urls).not.toContain('/c/');
  });

  it('orders by number of shared themes, then newest first', () => {
    expect(pickRelated(all[0], all).map((e) => e.url)).toEqual(['/d/', '/e/', '/b/']);
  });

  it('returns at most max entries', () => {
    expect(pickRelated(all[0], all, 2).map((e) => e.url)).toEqual(['/d/', '/e/']);
  });

  it('returns nothing for an article without themes', () => {
    expect(pickRelated({ url: '/x/', themes: [] }, all)).toEqual([]);
  });
});
