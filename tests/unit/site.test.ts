import { describe, it, expect } from 'vitest';
import { yearsSince, establishedOn, stats, site, navGroups, navFootLinks, navSearchLink, navLinks } from '~/lib/site';

describe('site.copyright', () => {
  it('spans from the founding year to the current year', () => {
    expect(site.copyright).toBe(`© 2006–${new Date().getFullYear()} 特定非営利活動法人（NPO法人）nest`);
  });
});

describe('yearsSince', () => {
  it('counts full years, adding one on the anniversary itself', () => {
    expect(yearsSince('2006-08-15', new Date(2026, 7, 14))).toBe(19);
    expect(yearsSince('2006-08-15', new Date(2026, 7, 15))).toBe(20);
    expect(yearsSince('2006-08-15', new Date(2026, 8, 25))).toBe(20);
  });

  it('does not add a year earlier in the same year', () => {
    expect(yearsSince('2006-08-15', new Date(2027, 0, 1))).toBe(20);
    expect(yearsSince('2006-08-15', new Date(2027, 7, 15))).toBe(21);
  });
});

describe('stats', () => {
  it('derives the years-since-founding figure from the founding date', () => {
    expect(establishedOn).toBe('2006-08-15');
    const founding = stats.find((s) => s.label === '設立から');
    expect(founding?.since).toBe(establishedOn);
    expect(founding?.value).toBe(yearsSince(establishedOn));
  });
});

describe('navigation', () => {
  it('groups the sidebar links and keeps contact/access for the sidebar foot', () => {
    const grouped = navGroups.flatMap((g) => g.links.map((l) => l.href));
    expect(grouped).toContain('/jobs/');
    expect(grouped).not.toContain('/contact/');
    expect(navFootLinks.map((l) => l.href)).toEqual(['/contact/', '/access/']);
  });

  it('never folds 意思決定支援 and 親なき後 in the sidebar', () => {
    const sudachi = navGroups.flatMap((g) => g.links).find((l) => l.href === '/sudachi/');
    expect(sudachi?.pinChildren).toBe(true);
    expect(sudachi?.children?.map((c) => c.href)).toEqual(['/sudachi/decision-support/', '/post-parent/']);
  });

  it('keeps the site search out of the numbered links (the sidebar shows it as a search box)', () => {
    expect(navSearchLink.href).toBe('/search/');
    expect(navGroups.flatMap((g) => g.links.map((l) => l.href))).not.toContain('/search/');
  });

  it('flattens every link, in order, for the footer sitemap', () => {
    expect(navLinks.map((l) => l.href)).toEqual([
      ...navGroups.flatMap((g) => g.links.map((l) => l.href)),
      '/contact/',
      '/access/',
      '/search/',
    ]);
    expect(new Set(navLinks.map((l) => l.href)).size).toBe(navLinks.length);
  });
});
