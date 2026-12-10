// 使い方: node koma.mjs <chunks.json> <出力フォルダ> [フォントのフォルダ]
// 語りの一区切りごとに、絵の下へ字幕を入れた 1280x720 の PNG を作る
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const chunks = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];
const fonts = process.argv[4] ?? '/tmp/fonts/node_modules/@fontsource';
const pub = resolve(import.meta.dirname, '../../../public');
mkdirSync(out, { recursive: true });
const face = (w) =>
  `@font-face{font-family:'Maru';font-weight:${w};src:url('file://${fonts}/zen-maru-gothic/files/zen-maru-gothic-japanese-${w}-normal.woff2') format('woff2');}`;
const iro = { 秀吉: '#b45309', 三成: '#1d4ed8', 信長: '#7f1d1d', 家康: '#166534', 秀次: '#6b21a8', 拾: '#be185d', 遺言書: '#3b2a20' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
for (const [i, c] of chunks.entries()) {
  const who = c.who.split('・')[0];
  const fuda = c.who ? `<span class="who" style="background:${iro[who] ?? '#3b2a20'}">${esc(c.who)}</span>` : '';
  const html = `<!doctype html><html lang="ja"><meta charset="utf-8"><style>${face(500)}${face(700)}
  html,body{margin:0;width:1280px;height:720px;overflow:hidden;background:#f6efe2;font-family:'Maru',sans-serif;color:#3b2a20}
  .pic{position:absolute;left:150px;top:10px;width:980px;height:551px;border:8px solid #9c6644;outline:3px solid #3b2a20;border-radius:6px;box-sizing:border-box;overflow:hidden}
  .pic img{width:100%;height:100%;display:block}
  .cap{position:absolute;left:40px;right:40px;top:572px;height:140px;display:flex;align-items:center;justify-content:center;gap:18px}
  .who{flex:none;color:#fff;font-weight:700;font-size:26px;padding:4px 16px;border-radius:999px}
  .txt{font-size:32px;font-weight:${c.who ? 700 : 500};line-height:1.45;text-wrap:balance;word-break:auto-phrase;max-width:${c.who ? 1000 : 1140}px}
  </style><div class="pic"><img src="file://${pub}${c.img}"></div><div class="cap">${fuda}<div class="txt">${esc(c.text)}</div></div>`;
  writeFileSync(`${out}/_koma.html`, html);
  await page.goto(`file://${out}/_koma.html`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(60);
  await page.screenshot({ path: `${out}/${String(i).padStart(3, '0')}.png` });
}
await browser.close();
console.log(chunks.length);
