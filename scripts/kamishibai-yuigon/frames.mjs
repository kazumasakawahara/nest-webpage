// 紙芝居「太閤さん、遺言書を書く」の各コマ（1600x900）
import * as C from './chara.mjs';
const O = C.O;
const st = (fill, sw = 6) => `fill="${fill}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;

/* ───────── 背景 ───────── */
const tatami = (y = 640, c = '#d9d2a0') => {
  let s = `<rect x="0" y="${y}" width="1600" height="${900 - y}" fill="${c}"/><path d="M0,${y} H1600" stroke="${O}" stroke-width="6"/>`;
  for (const x of [-200, 200, 600, 1000, 1400]) s += `<path d="M${x + 200},${y} L${x},900" stroke="#8a8456" stroke-width="5" opacity=".55"/>`;
  s += `<path d="M0,${y + 120} H1600" stroke="#8a8456" stroke-width="5" opacity=".55"/>`;
  return s;
};
// 金屏風
const byobu = (x, y, n = 4, w = 150, h = 380) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const dy = i % 2 ? 18 : 0;
    s += `<path d="M${x + i * w},${y + dy} L${x + (i + 1) * w},${y + 18 - dy} L${x + (i + 1) * w},${y + h + 18 - dy} L${x + i * w},${y + h + dy} Z" ${st(i % 2 ? '#e6c35c' : '#f1d27a')}/>`;
  }
  // 松
  s += `<g opacity=".8"><path d="M${x + 60},${y + h - 10} q20,-120 70,-190" fill="none" stroke="#6b4423" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="${x + 150}" cy="${y + 130}" rx="80" ry="34" fill="#52796f"/><ellipse cx="${x + 90}" cy="${y + 200}" rx="60" ry="26" fill="#52796f"/><ellipse cx="${x + 220}" cy="${y + 190}" rx="60" ry="24" fill="#52796f"/></g>`;
  return s;
};
// ふすま
const fusuma = (x, y = 150, w = 210, h = 490, open = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${st('#f4ecd8')}/><rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" fill="none" stroke="#b08968" stroke-width="4"/><circle cx="${x + (open ? 30 : w - 30)}" cy="${y + h / 2}" r="12" ${st('#3b2a20', 3)}/>`;
// 行灯
const andon = (x, y) =>
  `<g transform="translate(${x},${y})"><circle cx="0" cy="-90" r="150" fill="#ffd166" opacity=".28"/><path d="M-40,0 L-32,-170 L32,-170 L40,0 Z" ${st('#fff3c4')}/><path d="M-48,0 H48 M-36,-170 H36 M0,-170 V0" stroke="${O}" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-70" rx="14" ry="26" fill="#f77f00" opacity=".85"/></g>`;
const roomDay = () =>
  `<rect width="1600" height="640" fill="#f6ead0"/><rect x="0" y="100" width="1600" height="26" fill="#b08968" stroke="${O}" stroke-width="5"/>` + tatami();
const roomNight = () =>
  `<rect width="1600" height="640" fill="#3d405b"/><rect x="0" y="100" width="1600" height="26" fill="#2b2d42" stroke="${O}" stroke-width="5"/>` +
  // 丸窓と月
  `<circle cx="1320" cy="330" r="150" ${st('#1d2440')}/><circle cx="1360" cy="290" r="52" fill="#fff3b0"/><path d="M1170,330 H1470 M1320,180 V480" stroke="${O}" stroke-width="6"/>` +
  tatami(640, '#a9a47c');
const stars = (n = 26, seed = 7) => {
  let s = '';
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) s += `<circle cx="${rnd() * 1600}" cy="${rnd() * 420}" r="${2 + rnd() * 3}" fill="#fff8d6" opacity="${0.5 + rnd() * 0.5}"/>`;
  return s;
};
const flames = (y = 900, c1 = '#e85d04', c2 = '#ffba08') => {
  let s = '';
  for (let i = 0; i < 9; i++) {
    const x = i * 200 - 40;
    const h = 260 + ((i * 97) % 160);
    s += `<path d="M${x},${y} Q${x - 30},${y - h * 0.5} ${x + 60},${y - h} Q${x + 70},${y - h * 0.55} ${x + 130},${y - h * 0.8} Q${x + 190},${y - h * 0.4} ${x + 240},${y} Z" fill="${i % 2 ? c1 : c2}" opacity=".9"/>`;
  }
  return s;
};
const cloud = (x, y, s = 1, c = '#fff') =>
  `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,30 q-50,-6 -40,-46 q10,-34 52,-26 q14,-44 66,-40 q46,4 56,42 q48,-10 60,28 q8,38 -34,42 Z" fill="${c}" stroke="${O}" stroke-width="${5 / s}" stroke-linejoin="round"/></g>`;
// 大坂城の影
const castle = (x, y, s = 1, c = '#2b2118') =>
  `<g transform="translate(${x},${y}) scale(${s})" fill="${c}">
    <path d="M-260,0 L-200,-120 L200,-120 L260,0 Z"/>
    <path d="M-190,-120 L-230,-150 L-150,-190 L150,-190 L230,-150 L190,-120 Z"/><rect x="-140" y="-250" width="280" height="64"/>
    <path d="M-140,-250 L-180,-276 L-110,-310 L110,-310 L180,-276 L140,-250 Z"/><rect x="-96" y="-362" width="192" height="56"/>
    <path d="M-96,-362 L-136,-386 L-70,-420 L70,-420 L136,-386 L96,-362 Z"/><rect x="-56" y="-462" width="112" height="46"/>
    <path d="M-80,-462 L0,-520 L80,-462 Z"/></g>`;
// 紙芝居の舞台（自転車の荷台）
const butai = (x, y, s = 1, inner = '') =>
  `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="-150" cy="120" r="120" fill="none" stroke="${O}" stroke-width="12"/><circle cx="-150" cy="120" r="12" fill="${O}"/>
    <path d="M-150,120 L-150,0 M-150,120 L-66,36 M-150,120 L-234,36 M-150,120 L-30,120 M-150,120 L-270,120 M-150,120 L-66,204 M-150,120 L-234,204" stroke="${O}" stroke-width="4"/>
    <path d="M-150,120 L60,-10 L260,-10" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/>
    <rect x="-250" y="-70" width="330" height="76" rx="8" ${st('#b08968')}/><rect x="-232" y="-52" width="130" height="40" ${st('#9c6644', 4)}/><rect x="-86" y="-52" width="150" height="40" ${st('#9c6644', 4)}/>
    <rect x="-270" y="-360" width="370" height="292" rx="10" ${st('#9c6644')}/>
    <rect x="-244" y="-336" width="318" height="232" ${st('#fbf3df')}/>
    <g transform="translate(-85,-220)">${inner}</g>
    <path d="M-270,-360 L-330,-380 L-330,-110 L-270,-90" ${st('#7f5539')}/><path d="M100,-360 L160,-380 L160,-110 L100,-90" ${st('#7f5539')}/>
  </g>`;
// 聞き手の後ろ姿（年配の親御さんたち）
const audience = () => {
  const heads = [
    [150, '#9a9a9a', 1], [370, '#5c4a3d', 0], [600, '#c9c9c9', 1], [840, '#8b8b8b', 0], [1070, '#d6d6d6', 1], [1290, '#4a3f38', 0], [1480, '#aaa', 1],
  ];
  return heads
    .map(([x, c, bun], i) => {
      const y = 900 + (i % 2 ? 10 : -14);
      const coat = ['#6d597a', '#52796f', '#b56576', '#355070', '#7f5539', '#588157', '#6d6875'][i];
      return `<path d="M${x - 120},900 Q${x - 110},${y - 70} ${x},${y - 80} Q${x + 110},${y - 70} ${x + 120},900 Z" ${st(coat)}/><circle cx="${x}" cy="${y - 140}" r="74" ${st(c)}/>${bun ? `<circle cx="${x}" cy="${y - 222}" r="26" ${st(c)}/>` : ''}`;
    })
    .join('');
};
const paper = (x, y, w, h, rot = 0, c = '#fffdf5') => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" ${st(c)}/></g>`;
const T = (x, y, text, { size = 54, cls = '', color = O, w = '', rot = 0, extra = '' } = {}) =>
  `<div class="t ${cls}" style="left:${x}px;top:${y}px;font-size:${size}px;color:${color};${w ? `width:${w}px;` : ''}${rot ? `transform:rotate(${rot}deg);` : ''}${extra}">${text}</div>`;
const outline = '-webkit-text-stroke:14px #fffdf5;paint-order:stroke fill;';
const plate = (x, y, text, size = 34) =>
  T(x, y, text, { size, extra: 'background:#fffdf5;border:5px solid #3b2a20;border-radius:14px;padding:6px 22px;' });

// 手書きらしく見せる：一字ごとに、傾き・大きさ・位置・墨の濃さを少しずつ変える（乱数は種で固定）
function hand(text, seed = 1) {
  let r = seed * 7919 + 13;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280) - 0.5;
  // 句読点とかっこは前後の字にくっつける（行の頭に「、」が来ないように）
  const units = [];
  let pre = '';
  for (const ch of [...text]) {
    if (ch === '（') pre += ch;
    else if ('、。）'.includes(ch) && units.length) units[units.length - 1] += ch;
    else {
      units.push(pre + ch);
      pre = '';
    }
  }
  return units
    .map((u) => {
      if (u === '　') return u;
      const rot = (rnd() * 7).toFixed(1);
      const sc = (1 + rnd() * 0.14).toFixed(3);
      const dx = (rnd() * 5).toFixed(1);
      const dy = (rnd() * 3).toFixed(1);
      const op = (0.86 + (rnd() + 0.5) * 0.14).toFixed(2);
      return `<span style="display:inline-block;text-indent:0;transform:translate(${dx}px,${dy}px) rotate(${rot}deg) scale(${sc});opacity:${op};">${u}</span>`;
    })
    .join('');
}

/* ───────── コマ ───────── */
export const frames = [
  {
    id: '00-hyoshi',
    svg:
      `<rect width="1600" height="900" fill="#f6ead0"/><rect x="24" y="24" width="1552" height="852" rx="26" fill="none" stroke="#c1443c" stroke-width="10"/><rect x="44" y="44" width="1512" height="812" rx="18" fill="none" stroke="#e9b824" stroke-width="5"/>` +
      `<path d="M60,640 H1540" stroke="#b08968" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>` +
      C.nobunaga({ x: 1400, y: 330, s: 0.6, op: 0.9 }) +
      C.hitodama(1270, 150, 0.6) +
      C.ojisan({ x: 190, y: 850, s: 0.78, aR: 120, hold: C.hyoshigi }) +
      C.hidetsugu({ x: 1380, y: 850, s: 0.6 }) +
      C.ieyasu({ x: 1150, y: 850, s: 0.68 }) +
      C.mitsunari({ x: 900, y: 850, s: 0.68, aR: 30, hold: C.scroll() }) +
      C.hideyoshi({ x: 600, y: 850, s: 0.78, e: 'wide', m: 'o', b: 'worry', aR: 60, hold: C.brush, sweatOn: true }) +
      C.baby({ x: 400, y: 850, s: 0.7 }),
    html:
      T(120, 70, '紙芝居', { size: 46, color: '#fffdf5', extra: 'background:#c1443c;border-radius:12px;padding:4px 26px;letter-spacing:.2em;' }) +
      T(110, 140, '太閤さん、<br>遺言書を書く', { size: 108, cls: 'fude', extra: 'line-height:1.18;letter-spacing:.02em;' }) +
      T(120, 398, '― わが子に、何をどう残すか ―', { size: 36, color: '#7b2d26' }),
  },
  {
    id: '01-koujou',
    svg:
      `<rect width="1600" height="900" fill="#bfe3f2"/>` +
      cloud(300, 130, 1.1) + cloud(1250, 190, 0.9) +
      `<rect x="0" y="560" width="1600" height="340" fill="#e7d8b1"/><path d="M0,560 H1600" stroke="${O}" stroke-width="6"/>` +
      // 板塀
      `<rect x="0" y="330" width="1600" height="230" ${st('#b08968')}/>` +
      Array.from({ length: 13 }, (_, i) => `<path d="M${i * 130 + 40},330 V560" stroke="${O}" stroke-width="4" opacity=".5"/>`).join('') +
      butai(1020, 520, 1.25, C.hideyoshi({ x: 0, y: 105, s: 0.42 }) + C.baby({ x: -110, y: 100, s: 0.4 })) +
      C.ojisan({ x: 480, y: 760, s: 1.05, aR: 125, aL: 60, hold: C.hyoshigi, holdL: C.hyoshigi }) +
      audience(),
    html: T(96, 70, 'カン、カン！', { size: 92, cls: 'fude', color: '#c1443c', rot: -6, extra: outline }),
  },
  {
    id: '02-nemurenu',
    svg:
      roomNight() + stars(14) + andon(1040, 660) +
      // ゆりかご
      `<path d="M150,720 Q300,800 450,720 L430,650 L170,650 Z" ${st('#b08968')}/>` +
      C.baby({ x: 300, y: 700, s: 0.95 }) +
      C.hideyoshi({ x: 660, y: 840, s: 1.05, e: 'wide', m: 'frown', b: 'worry', sweatOn: true, aL: 40, aR: 100 }) +
      C.mitsunari({ x: 1330, y: 850, s: 0.95, e: 'sleepy', m: 'o', b: 'none' }),
    html:
      T(1400, 440, 'Z z z', { size: 50, color: '#fffdf5', rot: -10 }) +
      plate(70, 50, '文禄三年　伏見城　真夜中'),
  },
  {
    id: '03-shingen',
    svg:
      roomDay() + byobu(60, 190, 4) +
      C.hideyoshi({ x: 430, y: 850, s: 1.02, e: 'wide', m: 'big', b: 'up', aL: 80, aR: 80, sweatOn: true }) +
      C.mitsunari({ x: 1140, y: 850, s: 1.02, e: 'dot', m: 'open', b: 'flat', aL: 150 }) +
      paper(960, 330, 150, 250, -8) ,
    html:
      T(912, 222, '遺言書', { size: 62, cls: 'fude v', rot: -8 }) +
      T(120, 150, 'え、縁起でもない！', { size: 70, cls: 'fude', color: '#c1443c', rot: -5, extra: outline }),
  },
  {
    id: '04-nobunaga',
    svg:
      `<rect width="1600" height="900" fill="#2b1b2e"/>` + flames(900, '#9d0208', '#dc2f02') +
      `<rect width="1600" height="900" fill="#1d1a2f" opacity=".45"/>` +
      // 本能寺の影
      
      C.hitodama(980, 500, 1.0) + C.hitodama(1500, 330, 0.9, true) + C.hitodama(1040, 720, 0.8, true) +
      C.nobunaga({ x: 1240, y: 640, s: 1.3, aR: 70, e: 'dot', b: 'angry', m: 'o' }) +
      C.hideyoshi({ x: 560, y: 870, s: 0.82, e: 'wide', m: 'wavy', b: 'worry', sweatOn: true, flip: true }),
    html: T(90, 60, '猿、<br>わしの過ちを<br>繰り返すでない。', { size: 88, cls: 'fude', color: '#fffdf5', extra: 'line-height:1.3;text-shadow:0 0 18px #000,0 0 6px #000;' }),
  },
  {
    id: '05-makaseta',
    svg:
      roomDay() + fusuma(1180) + fusuma(1390) +
      // 文机と紙
      `<rect x="640" y="700" width="330" height="26" ${st('#7f5539')}/><rect x="660" y="726" width="22" height="90" ${st('#7f5539')}/><rect x="930" y="726" width="22" height="90" ${st('#7f5539')}/>` +
      `<rect x="700" y="672" width="200" height="28" ${st('#fffdf5')}/>` +
      `<g transform="translate(930,690) rotate(-30)"><rect x="-5" y="-70" width="10" height="80" rx="4" ${st('#9c6644', 4)}/></g>` +
      C.hideyoshi({ x: 330, y: 850, s: 1.02, e: 'happy', m: 'grin', aR: 86, hold: C.fan }) +
      C.mitsunari({ x: 1260, y: 850, s: 1.02, e: 'closed', m: 'flat', b: 'flat', aL: 96 }),
    html:
      T(110, 130, 'よきに はからえ', { size: 68, cls: 'fude', color: '#7b2d26', rot: -4, extra: outline }) +
      T(1000, 190, 'なりませぬ。', { size: 76, cls: 'fude', color: '#1d3557', rot: 4, extra: outline }),
  },
  {
    id: '06-subete',
    svg:
      roomDay() + byobu(60, 190, 3) + fusuma(1010) +
      `<rect x="1220" y="150" width="380" height="490" fill="#5c5470"/>` +
      `<rect x="1220" y="150" width="50" height="490" ${st('#f4ecd8')}/>` +
      C.hidetsugu({ x: 1450, y: 850, s: 0.92, e: 'side', flip: true }) +
      C.mitsunari({ x: 850, y: 850, s: 0.98, e: 'dot', m: 'o', b: 'worry', aL: 70, sweatOn: true }) +
      C.baby({ x: 330, y: 660, s: 0.72, e: 'happy' }) +
      C.hideyoshi({ x: 330, y: 850, s: 1.02, e: 'closed', m: 'frown', b: 'angry', aL: 150, aR: 150 }),
    html:
      T(90, 60, 'すべて、拾に！', { size: 84, cls: 'fude', color: '#c1443c', rot: -4, extra: outline }) +
      T(700, 250, '殿下、それでは<br>秀次さまが……', { size: 46, color: '#1d3557', extra: outline }),
  },
  {
    id: '07-dare',
    svg:
      roomDay() + fusuma(1380) +
      C.hideyoshi({ x: 330, y: 850, s: 1.0, e: 'side', m: 'flat', b: 'worry', aR: 150 }) +
      C.mitsunari({ x: 760, y: 850, s: 1.0, e: 'closed', m: 'flat', b: 'flat', aL: 150 }) +
      // 考えごとの雲
      `<circle cx="900" cy="420" r="14" ${st('#fff')}/><circle cx="950" cy="370" r="22" ${st('#fff')}/>` +
      cloud(1220, 250, 1.9) +
      C.ieyasu({ x: 1200, y: 400, s: 0.58 }),
    html:
      T(1400, 150, '？', { size: 120, color: '#c1443c' }) +
      T(80, 150, 'だれが、わしの想いを<br>かなえてくれるのじゃ', { size: 58, cls: 'fude', color: '#7b2d26', extra: outline }),
  },
  {
    id: '08-omakase',
    svg:
      roomDay() + byobu(90, 190, 3) + fusuma(1380) +
      C.hideyoshi({ x: 250, y: 850, s: 0.86, e: 'happy', m: 'open', aR: 70 }) +
      C.mitsunari({ x: 560, y: 850, s: 0.86, e: 'side', m: 'flat', b: 'worry', sweatOn: true }) +
      // 薬研（やげん）
      C.ieyasu({ x: 1130, y: 850, s: 1.12, aL: 40, aR: 40 }) +
      `<g transform="translate(-210,60)"><path d="M900,800 Q1000,880 1100,800 L1080,790 Q1000,840 920,790 Z" ${st('#6c757d')}/><circle cx="1000" cy="800" r="26" ${st('#adb5bd')}/><path d="M950,800 H1050" stroke="${O}" stroke-width="8" stroke-linecap="round"/></g>`,
    html:
      T(760, 60, 'お任せあれ。', { size: 96, cls: 'fude', color: '#3a5a40', extra: outline }) +
      T(1200, 200, 'お任せあれ。', { size: 60, cls: 'fude', color: '#3a5a40', extra: outline + 'opacity:.75;' }) +
      T(1330, 300, 'お任せあれ。', { size: 38, cls: 'fude', color: '#3a5a40', extra: outline + 'opacity:.55;' }),
  },
  {
    id: '09-yuigonsho',
    svg:
      `<rect width="1600" height="900" fill="#e9dcc0"/>` +
      `<rect x="250" y="50" width="1100" height="800" fill="#3b2a20" opacity=".18" transform="translate(12,14)"/>` +
      `<rect x="250" y="50" width="1100" height="800" ${st('#fffdf5')}/>` +
      C.hideyoshi({ x: 124, y: 870, s: 0.6, e: 'happy', m: 'grin', aR: 60, hold: C.brush }) +
      C.mitsunari({ x: 1480, y: 870, s: 0.6, e: 'closed', m: 'smile', b: 'none' }),
    html:
      `<div class="t v" style="left:300px;top:96px;width:1000px;height:708px;font-family:'Tegaki',serif;font-weight:400;font-size:34px;line-height:2.1;letter-spacing:.04em;color:#1f1a17;">
        <div style="font-size:64px;letter-spacing:.45em;margin-left:20px;text-align:center;">${hand('遺言書', 1)}</div>
        <div>${hand('遺言者豊臣秀吉は、次のとおり遺言する。', 2)}</div>
        <div style="padding-top:1em;text-indent:-1em;margin-right:10px;">${hand('一　遺言者は、遺言者の有する一切の財産を、遺言者の子　豊臣秀頼（文禄二年八月三日生）に相続させる。', 3)}</div>
        <div style="padding-top:1em;text-indent:-1em;margin-right:10px;">${hand('二　遺言者は、この遺言の遺言執行者として、次の者を指定する。', 4)}</div>
        <div style="padding-top:2em;">${hand('江戸　徳川家康', 5)}<br>${hand('　（天文十一年十二月二十六日生）', 6)}</div>
        <div style="margin-right:24px;">${hand('　文禄三年八月三日', 7)}</div>
        <div style="padding-top:2.6em;font-size:40px;">${hand('伏見　遺言者　豊臣秀吉', 8)}<span style="display:inline-block;margin-top:14px;width:76px;height:76px;border:6px solid #c1443c;border-radius:50%;color:#c1443c;font-family:'Mincho',serif;font-size:28px;font-weight:700;line-height:76px;text-align:center;letter-spacing:0;transform:rotate(-7deg);opacity:.9;">秀吉</span></div>
      </div>`,
  },
  {
    id: '10-iryubun',
    svg:
      `<rect width="1600" height="900" fill="#bfe3f2"/>` + cloud(1380, 120, 0.8) +
      `<rect x="0" y="700" width="1600" height="200" fill="#e7d8b1"/><path d="M0,700 H1600" stroke="${O}" stroke-width="6"/>` +
      // 掲示の板
      `<rect x="560" y="60" width="960" height="640" rx="16" ${st('#9c6644')}/><rect x="590" y="90" width="900" height="580" ${st('#fffdf5')}/>` +
      // 円グラフ（中心 880,400 半径 210）: 右半分＝自由に決められる分、左下 1/4＝ねね、左上 1/8＋1/8＝秀次・秀頼
      `<circle cx="880" cy="400" r="210" ${st('#f6e7b4')}/>` +
      `<path d="M880,400 L880,610 A210,210 0 0 1 670,400 Z" ${st('#f4a6a0')}/>` +
      `<path d="M880,400 L670,400 A210,210 0 0 1 731.5,251.5 Z" ${st('#b8a1d9')}/>` +
      `<path d="M880,400 L731.5,251.5 A210,210 0 0 1 880,190 Z" ${st('#e9b824')}/>` +
      C.ojisan({ x: 280, y: 860, s: 1.0, aR: 110, e: 'dot', m: 'open' }),
    html:
      T(640, 100, 'い・りゅう・ぶん（遺留分）', { size: 46, color: '#c1443c' }) +
      T(890, 330, '遺言で<br>自由に<br>決められる<br>２分の１', { size: 30, w: 180, extra: 'text-align:center;' }) +
      T(690, 450, 'ねね<br>４分の１', { size: 30, w: 170, extra: 'text-align:center;' }) +
      T(690, 318, '秀次', { size: 26 }) +
      T(792, 232, '秀頼', { size: 26 }) +
      T(1130, 200, '秀次　８分の１<br>秀頼　８分の１<br>ねね　４分の１', { size: 36 }) +
      T(1130, 420, '色のついた半分は、<br>遺言でも動かせない<br>家族の取り分', { size: 32, color: '#7b2d26' }),
  },
  {
    id: '11-seikyu',
    svg:
      roomDay() + byobu(980, 190, 4) +
      C.baby({ x: 520, y: 840, s: 1.5, e: 'wide', m: 'o' }) +
      C.hidetsugu({ x: 1150, y: 850, s: 1.0, e: 'closed', m: 'wavy', aL: 96, flip: false }) +
      paper(880, 560, 190, 250, 6),
    html:
      T(826, 470, '遺留分<br>侵害額<br>請求書', { size: 40, rot: 6, extra: 'text-align:center;width:120px;' }) +
      T(330, 90, '？', { size: 150, color: '#c1443c' }) +
      T(1010, 150, 'あの……<br>申し訳ないのですが', { size: 46, color: '#6d597a', extra: outline }),
  },
  {
    id: '12-koya',
    svg:
      `<rect width="1600" height="900" fill="#22223b"/>` + stars(40, 3) +
      `<circle cx="1280" cy="190" r="70" fill="#fff3b0"/>` +
      `<path d="M0,620 Q300,380 620,560 Q900,300 1240,520 Q1420,420 1600,560 V900 H0 Z" fill="#3a4a5e"/>` +
      `<path d="M0,760 Q380,560 800,720 Q1200,580 1600,740 V900 H0 Z" fill="#2c3a47"/>` +
      // 山道と杉
      `<path d="M700,900 Q780,780 720,700 Q680,640 760,590" fill="none" stroke="#c9b68c" stroke-width="26" stroke-linecap="round" opacity=".7"/>` +
      [[200, 760], [330, 800], [1100, 760], [1250, 790], [1420, 770], [520, 730], [960, 720]]
        .map(([x, y]) => `<path d="M${x},${y - 210} L${x - 56},${y} L${x + 56},${y} Z" fill="#1b2a33"/>`)
        .join('') +
      // 遠ざかる秀次の後ろ姿
      `<g transform="translate(748,640) scale(.3)"><path d="M-70,-178 Q-104,-60 -96,0 L96,0 Q104,-60 70,-178 Z" fill="#b8a1d9" stroke="${O}" stroke-width="10"/><ellipse cx="0" cy="-262" rx="96" ry="94" fill="#2b2118" stroke="${O}" stroke-width="10"/><path d="M-44,-340 Q-50,-462 -6,-476 Q46,-468 44,-340 Z" fill="#2b2118" stroke="${O}" stroke-width="10"/></g>`,
    html: T(90, 60, '文禄四年七月　高野山', { size: 40, color: '#fffdf5', extra: 'letter-spacing:.1em;opacity:.9;' }),
  },
  {
    id: '13-byosho',
    svg:
      roomDay() + byobu(80, 170, 4) +
      // 布団
      `<rect x="150" y="690" width="230" height="130" rx="40" ${st('#fffdf5')}/>` +
      C.hideyoshi({ x: 570, y: 740, s: 0.9, rot: -90, e: 'closed', m: 'frown', b: 'worry', crown: false }) +
      `<path d="M440,640 Q460,620 520,620 L1000,620 Q1060,630 1060,690 L1060,900 L440,900 Z" ${st('#c1443c')}/>` +
      `<path d="M440,640 Q460,620 520,620 L600,620 L600,900 L440,900 Z" ${st('#fffdf5')}/>` +
      C.hideyori({ x: 760, y: 700, s: 0.62 }) +
      C.ieyasu({ x: 1130, y: 860, s: 1.0, aL: 80 }) +
      C.mitsunari({ x: 1440, y: 860, s: 0.86, e: 'tear', m: 'frown', b: 'worry' }),
    html:
      plate(1010, 50, '慶長三年八月　伏見城') +
      T(420, 150, '秀頼のこと、<br>くれぐれも、たのむ……', { size: 60, cls: 'fude', color: '#7b2d26', extra: outline }),
  },
  {
    id: '14-osaka',
    svg:
      `<rect width="1600" height="900" fill="#7f1d1d"/>` + flames(900, '#e85d04', '#f48c06') +
      `<rect width="1600" height="900" fill="#370617" opacity=".35"/>` +
      castle(520, 800, 1.25) +
      `<rect x="0" y="800" width="1600" height="100" fill="#1b1210"/>` +
      C.ieyasu({ x: 1260, y: 900, s: 1.2, back: true }),
    html:
      plate(70, 50, '慶長二十年五月　大坂城') +
      T(1010, 170, 'お任せ、あれ……', { size: 64, cls: 'fude', color: '#fffdf5', extra: 'opacity:.6;text-shadow:0 0 14px #000;' }),
  },
  {
    id: '15-oshimai',
    svg:
      `<rect width="1600" height="900" fill="#cfe8f7"/>` +
      `<circle cx="800" cy="330" r="330" fill="#fff8d6" opacity=".7"/>` +
      cloud(260, 760, 2.0) + cloud(800, 800, 2.4) + cloud(1380, 770, 2.0) + cloud(200, 160, 0.9) + cloud(1400, 130, 0.8) +
      C.nobunaga({ x: 430, y: 600, s: 1.0, e: 'side', m: 'o', b: 'up' }) +
      C.hideyoshi({ x: 840, y: 700, s: 1.0, ghost: true, e: 'closed', m: 'wavy', b: 'worry' }) +
      C.mitsunari({ x: 1280, y: 720, s: 0.95, ghost: true, e: 'dot', m: 'open', b: 'flat', aL: 120, hold: C.scroll() }),
    html:
      T(1090, 120, 'ご説明いたします！', { size: 54, cls: 'fude', color: '#1d3557', rot: 4, extra: outline }) +
      T(640, 770, 'おしまい', { size: 84, cls: 'fude', color: '#c1443c', extra: outline + 'letter-spacing:.2em;' }),
  },
];
