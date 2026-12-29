// 使い方: node koma.mjs <chunks.json（synth.py が作る）> <出力フォルダ> [stills 秒,秒,… | range 始コマ-終コマ]
// 語りの長さから場面と札の時刻を決め（timeline.json）、honpen.html を 24コマ/秒で撮る（意思決定支援の動画の koma.mjs をもとにした）。
// stills を付けると、その時刻の絵だけ撮る。range を付けると、その範囲のコマだけ撮る（長いので分けて撮れる）。
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');   // この環境に入っている Playwright を使う
const chunks = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3], mode = process.argv[4], arg = process.argv[5];
const fonts = process.env.FONTS ?? '/tmp/fonts/node_modules/@fontsource/zen-maru-gothic/files';
const FPS = 24, NAGASA = { title: 4.4, ch1: 3.2, ch2: 3.2, ch3: 3.8, ch4: 3.2, ch5: 3.2, end: 9 };
mkdirSync(out + '/f', { recursive: true });
const cards = [], scenes = []; let t = 1.2;
for (const [i, c] of chunks.entries()) {
  if (c.cards) { for (const k of c.cards) { cards.push({ kind: k, at: t, dur: NAGASA[k] }); t += NAGASA[k]; } t += .5; }
  c.start = t;
  if (scenes.at(-1)?.name !== c.scene) scenes.push({ name: c.scene, t0: t, cardAt: c.cards ? cards.at(-c.cards.length).at : null });
  t += c.dur + (c.ma ?? (chunks[i + 1] && chunks[i + 1].scene !== c.scene ? .9 : .55));
}
cards.push({ kind: 'end', at: t, dur: NAGASA.end });
scenes.forEach((s, i) => { const n = scenes[i + 1]; s.t1 = n ? (n.cardAt != null ? n.cardAt + .5 : n.t0) : t + .5; });
const tl = { chunks, cards, scenes, end: t + NAGASA.end };
writeFileSync(out + '/timeline.json', JSON.stringify(tl, null, 1));
const zu = readFileSync(resolve(import.meta.dirname, '../../public/images/ai-tips/project-manual-repository.svg'), 'utf8');
const mascot = zu.split('<g transform="translate(70 448) scale(0.42)">')[1].split('\n  </g>')[0];   // 代表のマスコット（記事の図と同じ絵）
const html = readFileSync(resolve(import.meta.dirname, 'honpen.html'), 'utf8').replaceAll('FONTS/', `file://${fonts}/`)
  .replaceAll('IMG/', `file://${resolve(import.meta.dirname, '../../public/images/ai-tips')}/`).replace('MASCOT', mascot);
writeFileSync(out + '/_page.html', html);
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});   // リポジトリの Playwright と合わないときは CHROME=/opt/pw-browsers/chromium
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.log('ERR', e.message));
await page.goto(`file://${resolve(out)}/_page.html`);
await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth));
await page.evaluate((tl) => { window.setup(tl); return Promise.all(['500', '700', '900'].map((w) => document.fonts.load(`${w} 40px Maru`, '今日決Claude'))); }, tl);
const shot = async (s, path, q) => { await page.evaluate((s) => window.render(s), s); await page.screenshot({ path, type: 'jpeg', quality: q }); };
if (mode === 'stills') for (const s of arg.split(',').map(Number)) await shot(s, `${out}/s${s.toFixed(1).padStart(6, '0')}.jpg`, 80);
else { const n = Math.round(tl.end * FPS), [a, b] = mode === 'range' ? arg.split('-').map(Number) : [0, n]; for (let i = a; i < Math.min(b, n); i++) await shot(i / FPS, `${out}/f/${String(i).padStart(5, '0')}.jpg`, 92); console.log('koma', a, Math.min(b, n), 'zenbu', n); }
await browser.close();
console.log(scenes.map((s) => `${s.name} ${s.t0.toFixed(1)}`).join(' / '), 'end', tl.end.toFixed(1));
