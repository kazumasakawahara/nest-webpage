import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:4321',
    trace: 'on-first-retry',
    // クラウド実行環境など、同梱の Chromium を使いたい時だけ PW_CHROMIUM_PATH で指定する（未設定なら従来どおり）
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
  },
  webServer: {
    command: 'npm run dev',
    // イベント記事の札の試験（news-sold-out.spec.ts）のために、ページを作る側の「いま」を開催前に固定する。
    // E2E_BASE_URL で自分のサーバーを使うときは、そのサーバーを同じ E2E_NOW つきで起動する
    env: { E2E_NOW: '2026-10-01T00:00:00+09:00' },
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
