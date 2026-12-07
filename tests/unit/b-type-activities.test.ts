import { describe, it, expect } from 'vitest';
import { bTypeActivities } from '~/lib/b-type-activities';

const day = (s: string) => new Date(`${s}T00:00:00Z`);
const item = (id: string, date: string, data: { bType?: boolean; draft?: boolean } = {}) => ({
  id,
  data: { date: day(date), ...data },
});

describe('bTypeActivities', () => {
  it('keeps only articles marked bType, newest first', () => {
    const items = [
      item('old', '2026-11-12', { bType: true }),
      item('other', '2026-12-01'),
      item('new', '2026-12-07', { bType: true }),
    ];
    expect(bTypeActivities(items).map((i) => i.id)).toEqual(['new', 'old']);
  });

  it('leaves out drafts', () => {
    const items = [item('draft', '2026-12-07', { bType: true, draft: true })];
    expect(bTypeActivities(items)).toEqual([]);
  });
});
