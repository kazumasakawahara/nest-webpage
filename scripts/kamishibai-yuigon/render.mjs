// 使い方: node render.mjs <出力フォルダ> [フォントのフォルダ]
// frames.mjs の各コマを 1600x900 の PNG にする（フォントは @fontsource の woff2 を読む）
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { frames } from './frames.mjs';

const out = process.argv[2] ?? '/tmp/kami-out';
const fonts = process.argv[3] ?? '/tmp/fonts/node_modules/@fontsource';
const only = process.argv[4];
mkdirSync(out, { recursive: true });
const face = (fam, pkg, w) =>
  `@font-face{font-family:'${fam}';font-weight:${w};src:url('file://${fonts}/${pkg}/files/${pkg}-japanese-${w}-normal.woff2') format('woff2');}`;
const css = [
  face('Maru', 'zen-maru-gothic', 500),
  face('Maru', 'zen-maru-gothic', 700),
  face('Fude', 'yuji-syuku', 400),
  // 遺言書の手書きの字（TEGAKI で別の書体に替えられる）
  face('Tegaki', process.env.TEGAKI ?? 'yuji-boku', 400),
  face('Mincho', 'shippori-mincho-b1', 500),
  face('Mincho', 'shippori-mincho-b1', 700),
].join('\n');

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
for (const f of frames) {
  if (only && !f.id.startsWith(only)) continue;
  const html = `<!doctype html><meta charset="utf-8"><style>${css}
  html,body{margin:0;width:1600px;height:900px;overflow:hidden;font-family:'Maru',sans-serif}
  .f{position:relative;width:1600px;height:900px}
  svg{position:absolute;inset:0}
  .t{position:absolute;color:#3b2a20;font-weight:700;line-height:1.35}
  .fude{font-family:'Fude',serif;font-weight:400}
  .v{writing-mode:vertical-rl}
  </style><div class="f"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">${f.svg}</svg>${f.html ?? ''}</div>`;
  writeFileSync(`${out}/${f.id}.html`, html);
  await page.goto(`file://${out}/${f.id}.html`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${out}/${f.id}.png` });
  console.log(f.id);
}
await browser.close();
