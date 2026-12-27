// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import * as pagefind from 'pagefind';

// Build-time site search index (Pagefind). Written to dist/client/pagefind/ after the pages are built.
// Only <main data-pagefind-body> (BaseLayout) is indexed, so /apps/ and public/internal/ stay out.
const pagefindIndex = {
  name: 'pagefind-index',
  hooks: {
    'astro:build:done': async () => {
      const site = fileURLToPath(new URL('./dist/client', import.meta.url));
      const { index } = await pagefind.createIndex();
      const { page_count } = await index.addDirectory({ path: site });
      await index.writeFiles({ outputPath: `${site}/pagefind` });
      await pagefind.close();
      console.log(`[pagefind] indexed ${page_count} pages`);
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://www.nponest.com',
  output: 'static',
  adapter: cloudflare({
    platformProxy: { enabled: true },
  }),
  integrations: [
    sitemap({
      filter: (page) =>
        // 会員ページ（noindex）と、静かな公開中のアプリはサイトマップに載せない
        !page.includes('/members/') && !page.includes('/apps/'),
    }),
    pagefindIndex,
  ],
  server: {
    // プレビュー環境が割り当てる PORT を尊重（未指定なら Astro 既定の 4321）
    port: process.env.PORT ? Number(process.env.PORT) : 4321,
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    define: {
      // 下書き（draft: true）の寄稿を、PR の確認用ページでだけ読めるようにする。
      // Cloudflare のビルドが渡すブランチ名を見て、main 以外のときだけ true。本番（main）と手元のビルドでは false
      __SHOW_DRAFTS__: JSON.stringify(
        Boolean(process.env.WORKERS_CI_BRANCH) && process.env.WORKERS_CI_BRANCH !== 'main',
      ),
      // 画面の通しテスト（tests/e2e）のときだけ、イベント記事のページを作る時点の「いま」を固定する（src/lib/event-news.ts）。
      // playwright.config.ts が E2E_NOW を付けて dev サーバーを起動する。本番と手元のビルドでは空で、実際の日時を使う
      __E2E_NOW__: JSON.stringify(process.env.E2E_NOW ?? ''),
    },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
