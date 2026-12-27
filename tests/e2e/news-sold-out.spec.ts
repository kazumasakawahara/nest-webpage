import { test, expect } from '@playwright/test';

// イベント記事の札と囲み（src/lib/event-news.ts）。
// 満席（soldOut）は開催日（eventDate）まで。開催日を過ぎるか開催報告（reportOf）が出たら「終了」に変わる
const CONCERT = '/news/2026-09-02-kimachiya-autumn-concert/';
const CONCERT_REPORT = '/news/2026-10-21-kimachiya-autumn-concert-report/';
// 開催報告の付いていない告知（開催日 2026-10-24）。ブラウザ側で「終了」に切り替わるところを確かめる
const UPCOMING = '/news/2026-10-06-nf-inclusion-seminar-5/';

// UPCOMING の2件は、ページを作る側の「いま」が開催前でないと確かめられない（開催日を過ぎて作ったページは、最初から「終了」）。
// 実際の日付に左右されないよう、サーバーは E2E_NOW で開催前に固定して起動する（playwright.config.ts）。
// ブラウザ側で切り替わる札には data-show-after が付く。これが無いのは、サーバーが固定されていないか、この記事に開催報告が付いたとき
const NOT_UPCOMING =
  'ブラウザ側で切り替わる札がない。dev サーバーを E2E_NOW=2026-10-01T00:00:00+09:00 つきで起動したか、この告知に開催報告（reportOf）が付いていないかを確かめる';
const switchedBadge = '.news-article__head .badge--closed[data-show-after]';

test('a past event with a report shows 終了 in the list, not 満席', async ({ page }) => {
  await page.goto('/news/');
  const concert = page.locator(`a[href="${CONCERT}"]`);
  await expect(concert.locator('.badge--closed:visible')).toHaveText('終了');
  await expect(concert.locator('.badge--sold-out')).toHaveCount(0);
});

test('the announcement points to its report at the top', async ({ page }) => {
  await page.goto(CONCERT);
  await expect(page.locator('.news-article__head .badge--closed:visible')).toHaveText('終了');
  await expect(page.locator('.news-article__head .badge--sold-out')).toHaveCount(0);
  const notice = page.getByRole('note').filter({ hasText: '開催報告を掲載しました' });
  await expect(notice).toBeVisible();
  await expect(notice.getByRole('link')).toHaveAttribute('href', CONCERT_REPORT);
  await expect(page.getByText('満席となりました')).toHaveCount(0);
});

test('an upcoming event switches to 終了 in the browser once its day has passed', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-10-25T00:00:01+09:00'));
  await page.goto(UPCOMING);
  await expect(page.locator(switchedBadge), NOT_UPCOMING).toHaveCount(1);
  await expect(page.locator(switchedBadge)).toBeVisible();
  await expect(page.getByRole('note').filter({ hasText: 'このイベントは終了しました' })).toBeVisible();
});

test('an upcoming event shows no 終了 before its day', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-10-24T20:00:00+09:00'));
  await page.goto(UPCOMING);
  await expect(page.locator(switchedBadge), NOT_UPCOMING).toHaveCount(1);
  await expect(page.locator('.news-article__head .badge--closed')).toBeHidden();
  await expect(page.getByRole('note')).toBeHidden();
});

test('other news pages show no event notice', async ({ page }) => {
  await page.goto('/news/2026-08-30-zei-no-tokurei/');
  await expect(page.locator('.badge--sold-out, .badge--closed')).toHaveCount(0);
  await expect(page.getByRole('note')).toHaveCount(0);
});
