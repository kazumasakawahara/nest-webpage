// 使い方: node koma.mjs <chunks.json（synth.py が作る）> <出力フォルダ> [stills 秒,秒,…]
// 語りの長さから場面の時刻を決め、boutou.html を 24コマ/秒で撮る。stills を付けると、その時刻の絵だけ撮る。
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');   // この環境に入っている Playwright を使う
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const chunks = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3]; const stills = process.argv[4]?.split(',').map(Number);
const fonts = process.env.FONTS ?? '/tmp/fonts/node_modules/@fontsource/zen-maru-gothic/files';
const FPS = 24, MA = [.6, .7, .5, 1.1, .7, 1.1, .9, 2.6];   // 区切りのあとの間（秒）
mkdirSync(out + '/f', { recursive: true });
let t = 1.2; for (const [i, c] of chunks.entries()) { c.start = t; t += c.dur + MA[i]; }
const tl = { chunks, title: t, end: t + 4.5 };
writeFileSync(out + '/timeline.json', JSON.stringify(tl, null, 1));
const html = readFileSync(resolve(import.meta.dirname, 'boutou.html'), 'utf8').replaceAll('FONTS/', `file://${fonts}/`);
writeFileSync(out + '/_page.html', html);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(`file://${resolve(out)}/_page.html`);
await page.evaluate((tl) => { window.setup(tl); return document.fonts.ready; }, tl);
await page.evaluate(() => Promise.all(['500', '700', '900'].map((w) => document.fonts.load(`${w} 40px Maru`, '今日決'))));
if (stills) for (const s of stills) { await page.evaluate((s) => window.render(s), s); await page.screenshot({ path: `${out}/s${s}.jpg`, type: 'jpeg', quality: 80 }); }
else { const n = Math.round(tl.end * FPS); for (let i = 0; i < n; i++) { await page.evaluate((s) => window.render(s), i / FPS); await page.screenshot({ path: `${out}/f/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }); } console.log(n); }
await browser.close(); console.log(JSON.stringify(chunks.map((c) => +c.start.toFixed(2))), tl.title.toFixed(2), tl.end.toFixed(2));
