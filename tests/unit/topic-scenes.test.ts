import { describe, expect, it } from 'vitest';
import { SCENE_KEYS, SCENE_LABELS, matchesAllWords, sceneCounts } from '../../src/lib/topic-scenes';

describe('sceneCounts', () => {
  it('counts articles per scene in the fixed order and drops empty scenes', () => {
    const counts = sceneCounts([
      { scenes: ['kenri', 'grouphome'] },
      { scenes: ['grouphome'] },
      { scenes: [] },
    ]);
    expect(counts.map((c) => [c.key, c.count])).toEqual([
      ['grouphome', 2],
      ['kenri', 1],
    ]);
  });

  it('has a label for every scene', () => {
    for (const key of SCENE_KEYS) expect(SCENE_LABELS[key]).toBeTruthy();
  });
});

describe('matchesAllWords', () => {
  const text = 'グループホームの報酬改定、4つの論点が出そろう';

  it('needs every word to be in the text', () => {
    expect(matchesAllWords(text, 'グループホーム 報酬')).toBe(true);
    expect(matchesAllWords(text, 'グループホーム 後見')).toBe(false);
  });

  it('treats an empty term as a match', () => {
    expect(matchesAllWords(text, '  ')).toBe(true);
  });
});
