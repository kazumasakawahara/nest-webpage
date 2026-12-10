# 紙芝居「太閤さん、遺言書を書く」の絵

寄稿 `src/content/post-parent/2026-12-10-taikou-san-yuigonsho.md` の絵（表紙と15枚）を作る道具。

- `chara.mjs` 登場人物（秀吉・三成・家康・秀次・信長・紙芝居のおじさん・拾）
- `frames.mjs` 1枚ごとの構図と、絵の中の文字
- `render.mjs` 1600x900 の PNG に書き出す（Playwright）
- `to-webp.mjs` WebP にして `public/images/post-parent/yuigon-kamishibai/` へ

絵の中の文字は Zen Maru Gothic・Yuji Syuku・Shippori Mincho B1、遺言書の手書きの字は Yuji Boku。リポジトリには入れていないので、
作り直すときは別のフォルダで `npm install @fontsource/zen-maru-gothic @fontsource/yuji-syuku @fontsource/shippori-mincho-b1 @fontsource/yuji-boku` してから

```bash
node render.mjs /tmp/kami-out <上のフォルダ>/node_modules/@fontsource
node to-webp.mjs /tmp/kami-out ../../public/images/post-parent/yuigon-kamishibai
```
