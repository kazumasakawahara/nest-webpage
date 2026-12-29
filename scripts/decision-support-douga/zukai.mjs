// 使い方: node zukai.mjs <出力.png>
// 動画と同じ絵柄で、ページの図解（1920x1080 の2倍）を作る。部品は honpen.html のものを使う。
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const fonts = process.env.FONTS ?? '/tmp/fonts/node_modules/@fontsource/zen-maru-gothic/files';
const tmp = '/tmp/_zukai.html';
writeFileSync(tmp, readFileSync(resolve(import.meta.dirname, 'honpen.html'), 'utf8').replaceAll('FONTS/', `file://${fonts}/`));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
page.on('pageerror', (e) => console.log('ERR', e.message));
await page.goto('file://' + tmp);
await page.evaluate(() => {
  for (const id of ['shou', 'toi', 'cap', 'card']) document.getElementById(id).style.display = 'none';
  const koma = (x, y, n, c, midashi, l) => card(x, y, 800, 196, { stroke: c, r: 24 }) + `<circle cx="${x + 74}" cy="${y + 98}" r="46" fill="${c}"/>` + T(x + 74, y + 118, String(n), { size: 56, w: 900, fill: SHIRO })
    + T(x + 146, y + 72, midashi, { size: 36, w: 900, fill: G9, a: 'start' }) + TL(x + 146, y + 120, l, { size: 24, w: 500, a: 'start', lh: 38 });
  const retsu = (x, c, bg, title, items) => `<rect x="${x}" y="336" width="880" height="716" rx="30" fill="${bg}"/>` + pill(x + 440, 384, title, { fill: c, size: 38 }) + items.map(([m, l], i) => koma(x + 40, 432 + i * 206, i + 1, c, m, l)).join('');
  document.getElementById('scenes').innerHTML = `<rect width="1920" height="1080" fill="#faf6ef"/>`
    + card(60, 40, 1800, 270, { r: 36 })
    + hito({ k: 'ken', x: 190, y: 292, s: .5, shirt: KI, face: 'h', look: 1 }) + hito({ k: 'sewa', x: 1740, y: 292, s: .5, face: 's', look: -1, aL: [-170, -240] }) + KON_S(1630, 190, .5) + KI_S(1600, 130, .5)
    + T(960, 116, '「決める」を、本人の手に', { size: 74, w: 900, fill: G9 })
    + `<text x="960" y="194" text-anchor="middle" font-size="36" font-weight="700" fill="${INK}">意思決定支援とは、良い答えを出してあげることではなく、</text>`
    + `<text x="960" y="250" text-anchor="middle" font-size="36" font-weight="700" fill="${INK}"><tspan fill="${T5}" font-weight="900">自分のことを自分でコントロールする権利</tspan>を、周りが支えることです。</text>`
    + retsu(60, T5, '#f6ece4', 'まず、知っておきたいこと', [
      ['「決めてあげる」と「支える」は違う', ['寒い日に暖かいシャツを選んであげる。答えは正しくても、', 'それは「代わりに決めた」のです。']],
      ['はじめから、誰にでもある権利', ['上手にできる人だけのごほうびではありません。', '憲法13条と障害者権利条約が、よりどころです。']],
      ['親切な先回りが、決める機会を減らす', ['迷う場面がなくなると、選ぶ経験がたまりません。', '決められない人ではなく、機会のなかった人です。']]])
    + retsu(980, G7, '#e8efe6', '周りにできること', [
      ['小さな選択を重ねる', ['お昼ご飯、今日の服。決める力は、足腰と同じで、', '使った分だけ育ちます。']],
      ['その人の伝え方で、ちゃんと伝わる', ['言葉でも、指さしでも、表情でも。', '伝わって形になると、次の「こうしたい」が生まれます。']],
      ['親が知っていることを、次の人へ', ['長年の手がかりを、言葉にして渡しておく。', '権利に時効はありません。何歳からでもやり直せます。']]]);
  return document.fonts.ready;
});
await page.evaluate(() => Promise.all(['500', '700', '900'].map((w) => document.fonts.load(`${w} 40px Maru`, '今日決'))));
await page.screenshot({ path: process.argv[2] });
await browser.close();
