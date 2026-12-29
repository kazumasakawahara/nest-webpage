import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { currentOverviewVideo, overviewVideos } from '../../src/lib/decision-support-videos';

describe('意思決定支援の概要動画', () => {
  it('新しい順に並び、いちばん上が概要の欄に出る', () => {
    const dates = overviewVideos.map((v) => v.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(currentOverviewVideo).toBe(overviewVideos[0]);
  });

  it('動画とポスターのファイルがあり、ダウンロードの名前が重ならない', () => {
    for (const v of overviewVideos) {
      expect(existsSync(`public${v.file}`), v.file).toBe(true);
      expect(existsSync(`public${v.poster}`), v.poster).toBe(true);
      expect(v.chapters[0].t).toBe(0);
    }
    expect(new Set(overviewVideos.map((v) => v.slug)).size).toBe(overviewVideos.length);
  });
});
