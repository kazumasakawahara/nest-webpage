// 紙芝居「太閤さん、遺言書を書く」の登場人物（マスコット風の SVG）
// 原点は足もとの中央。s=1 で身長およそ 400。
export const O = '#3b2a20';
const SW = 6;
const st = (fill, extra = '') =>
  `fill="${fill}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round" ${extra}`;
const line = (extra = '') =>
  `fill="none" stroke="${O}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}`;

export const g = (inner, { x = 0, y = 0, s = 1, flip = false, op = 1, rot = 0 } = {}) =>
  `<g transform="translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})" opacity="${op}">${inner}</g>`;

const HY = -262; // 頭の中心

function eyes(kind, dx = 40, y = HY + 4) {
  const e = (x) => {
    switch (kind) {
      case 'happy':
        return `<path d="M${x - 14},${y + 4} Q${x},${y - 14} ${x + 14},${y + 4}" ${line()}/>`;
      case 'closed':
        return `<path d="M${x - 14},${y} Q${x},${y + 10} ${x + 14},${y}" ${line()}/>`;
      case 'sleepy':
        return `<path d="M${x - 14},${y} L${x + 14},${y}" ${line()}/>`;
      case 'wide':
        return `<circle cx="${x}" cy="${y}" r="17" ${st('#fff')}/><circle cx="${x}" cy="${y}" r="6" fill="${O}"/>`;
      case 'side':
        return `<circle cx="${x}" cy="${y}" r="15" ${st('#fff')}/><circle cx="${x + 7}" cy="${y + 2}" r="6" fill="${O}"/>`;
      case 'tear':
        return `<circle cx="${x}" cy="${y}" r="10" fill="${O}"/><path d="M${x + 12},${y + 10} q8,16 0,22 q-8,-6 0,-22z" fill="#8ecae6" stroke="${O}" stroke-width="3"/>`;
      default:
        return `<circle cx="${x}" cy="${y}" r="10" fill="${O}"/><circle cx="${x + 3}" cy="${y - 3}" r="3" fill="#fff"/>`;
    }
  };
  return e(-dx) + e(dx);
}

function brows(kind, dx = 40, y = HY - 24, w = 5) {
  const b = (x, sgn) => {
    switch (kind) {
      case 'worry':
        return `<path d="M${x - 16 * sgn},${y - 8} L${x + 16 * sgn},${y + 4}" ${line(`stroke-width="${w}"`)}/>`;
      case 'angry':
        return `<path d="M${x - 16 * sgn},${y + 6} L${x + 16 * sgn},${y - 8}" ${line(`stroke-width="${w + 2}"`)}/>`;
      case 'flat':
        return `<path d="M${x - 16},${y} L${x + 16},${y}" ${line(`stroke-width="${w + 3}"`)}/>`;
      case 'up':
        return `<path d="M${x - 15},${y - 6} Q${x},${y - 16} ${x + 15},${y - 6}" ${line(`stroke-width="${w}"`)}/>`;
      default:
        return '';
    }
  };
  // sgn: 外側が下がる（worry）／内側が下がる（angry）を左右対称にする
  return b(-dx, -1) + b(dx, 1);
}

function mouth(kind, y = HY + 44) {
  switch (kind) {
    case 'open':
      return `<path d="M-18,${y - 6} Q0,${y + 26} 18,${y - 6} Z" ${st('#c1443c')}/>`;
    case 'big':
      return `<ellipse cx="0" cy="${y + 4}" rx="22" ry="20" ${st('#c1443c')}/>`;
    case 'o':
      return `<ellipse cx="0" cy="${y + 2}" rx="9" ry="11" ${st('#c1443c')}/>`;
    case 'flat':
      return `<path d="M-14,${y} L14,${y}" ${line()}/>`;
    case 'frown':
      return `<path d="M-16,${y + 6} Q0,${y - 10} 16,${y + 6}" ${line()}/>`;
    case 'wavy':
      return `<path d="M-18,${y} q6,-8 12,0 t12,0 t12,0" ${line()}/>`;
    case 'grin':
      return `<path d="M-22,${y - 6} Q0,${y + 22} 22,${y - 6} Z" ${st('#fff')}/>`;
    default:
      return `<path d="M-16,${y - 4} Q0,${y + 14} 16,${y - 4}" ${line()}/>`;
  }
}

const cheeks = (dx = 66, y = HY + 30, c = '#f28482') =>
  `<ellipse cx="${-dx}" cy="${y}" rx="17" ry="10" fill="${c}" opacity=".55"/><ellipse cx="${dx}" cy="${y}" rx="17" ry="10" fill="${c}" opacity=".55"/>`;

const sweat = (x = 96, y = HY - 50) =>
  `<path d="M${x},${y} q14,24 0,34 q-14,-10 0,-34z" fill="#8ecae6" stroke="${O}" stroke-width="4"/>`;

function head({ skin, rx = 106, ry = 96, earR = 20, earY = 6 }) {
  return (
    `<circle cx="${-rx + 2}" cy="${HY + earY}" r="${earR}" ${st(skin)}/><circle cx="${rx - 2}" cy="${HY + earY}" r="${earR}" ${st(skin)}/>` +
    `<ellipse cx="0" cy="${HY}" rx="${rx}" ry="${ry}" ${st(skin)}/>`
  );
}

// 腕：a は真下を 0 として外側へ開く角度（度）。side は -1（向かって左）／1（右）
function arm(side, a, { sleeve, skin, len = 78, sy = -150, sx = 66, hold = '' }) {
  const rot = -side * a;
  return `<g transform="translate(${side * sx},${sy}) rotate(${rot})">
    <path d="M-26,0 Q-34,${len} -22,${len + 6} L22,${len + 6} Q34,${len} 26,0 Z" ${st(sleeve)}/>
    <circle cx="0" cy="${len + 20}" r="17" ${st(skin)}/>${hold}</g>`;
}

function body({ color, inner = '#fff', w = 1, h = 178, collar = true, obi = null }) {
  const a = 72 * w,
    b = 98 * w;
  return (
    `<path d="M${-a},${-h} Q${-b - 8},${-h * 0.35} ${-b},0 L${b},0 Q${b + 8},${-h * 0.35} ${a},${-h} Z" ${st(color)}/>` +
    (collar
      ? `<path d="M${-a * 0.55},${-h} L0,${-h + 70} L${a * 0.55},${-h} Z" ${st(inner)}/><path d="M${-a * 0.55},${-h} L${a * 0.25},${-h + 96}" ${line()}/>`
      : '') +
    (obi ? `<rect x="${-b + 6}" y="${-h + 96}" width="${(b - 6) * 2}" height="26" ${st(obi)}/>` : '') +
    `<ellipse cx="${-b * 0.45}" cy="2" rx="30" ry="12" ${st('#fdf6e3')}/><ellipse cx="${b * 0.45}" cy="2" rx="30" ry="12" ${st('#fdf6e3')}/>`
  );
}

const topknot = (c = '#2b2118', y = HY - 92) =>
  `<rect x="-13" y="${y - 22}" width="26" height="40" rx="11" ${st(c)}/><ellipse cx="0" cy="${y - 26}" rx="24" ry="13" ${st(c)}/>`;
const hairCap = (c = '#2b2118', rx = 106, ry = 96) =>
  `<path d="M${-rx + 4},${HY - 14} Q${-rx + 10},${HY - ry - 6} 0,${HY - ry - 2} Q${rx - 10},${HY - ry - 6} ${rx - 4},${HY - 14} Q${rx * 0.5},${HY - ry * 0.62} 0,${HY - ry * 0.6} Q${-rx * 0.5},${HY - ry * 0.62} ${-rx + 4},${HY - 14} Z" ${st(c)}/>`;

// ひょうたん（千成瓢箪）
const gourd = (x, y, s = 1, c = '#fff3b0') =>
  `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="12" r="15" ${st(c, 'stroke-width="4"')}/><circle cx="0" cy="-9" r="10" ${st(c, 'stroke-width="4"')}/><path d="M0,-19 v-8" ${line('stroke-width="4"')}/></g>`;

const ghostCrown = (y = HY - 84) => `<path d="M-30,${y + 26} L0,${y - 22} L30,${y + 26} Z" ${st('#fff')}/>`;

/* ───────── 秀吉 ───────── */
export function hideyoshi(o = {}) {
  const { e = 'dot', m = 'smile', b = 'none', aL = 14, aR = 14, hold = '', holdL = '', sweatOn = false, ghost = false, crown = true } = o;
  const skin = ghost ? '#e3ecf3' : '#f2c79b';
  const gold = ghost ? '#f3ecc8' : '#e9b824';
  const inner =
    arm(-1, aL, { sleeve: gold, skin, hold: holdL }) +
    arm(1, aR, { sleeve: gold, skin, hold }) +
    body({ color: gold, inner: ghost ? '#f3d9d9' : '#c1443c', obi: ghost ? '#c9d6df' : '#7b2d26' }) +
    gourd(-52, -52, 0.9) +
    gourd(52, -52, 0.9) +
    // 大きな耳と顔
    head({ skin, earR: 32, earY: -2 }) +
    `<ellipse cx="0" cy="${HY + 22}" rx="74" ry="62" fill="${ghost ? '#f1f5f8' : '#f9dcbb'}"/>` +
    `<path d="M-40,${HY - 58} q40,-12 80,0 M-30,${HY - 72} q30,-8 60,0" ${line('stroke-width="3" opacity=".5"')}/>` +
    (crown && !ghost
      ? `<path d="M-64,${HY - 74} Q-60,${HY - 130} 0,${HY - 132} Q60,${HY - 130} 64,${HY - 74} Z" ${st('#2b2118')}/>` +
        `<path d="M-28,${HY - 128} L-40,${HY - 214} Q-22,${HY - 226} -8,${HY - 214} L-6,${HY - 130} Z" ${st('#e9b824')}/>` +
        `<path d="M28,${HY - 128} L40,${HY - 214} Q22,${HY - 226} 8,${HY - 214} L6,${HY - 130} Z" ${st('#e9b824')}/>`
      : '') +
    (ghost ? ghostCrown() : '') +
    brows(b) +
    eyes(e) +
    cheeks() +
    `<path d="M-30,${HY + 34} q14,-10 28,-2 M30,${HY + 34} q-14,-10 -28,-2" ${line('stroke-width="4"')}/>` +
    mouth(m, HY + 52) +
    `<path d="M-8,${HY + 84} l8,16 l8,-16" ${st('#6b5d52', 'stroke-width="4"')}/>` +
    (sweatOn ? sweat(112) : '');
  return g(inner, o);
}

/* ───────── 三成 ───────── */
export function mitsunari(o = {}) {
  const { e = 'dot', m = 'flat', b = 'flat', aL = 10, aR = 10, hold = '', holdL = '', sweatOn = false, ghost = false } = o;
  const skin = ghost ? '#e3ecf3' : '#f7d9bb';
  const ai = ghost ? '#b9c9da' : '#3d5a80';
  const inner =
    arm(-1, aL, { sleeve: '#e9ecef', skin, hold: holdL }) +
    arm(1, aR, { sleeve: '#e9ecef', skin, hold }) +
    body({ color: '#e9ecef', inner: '#fff', w: 0.9, obi: null }) +
    // 肩衣（かたぎぬ）
    `<path d="M-128,-196 L-24,-178 L-40,-70 L-96,-70 Z" ${st(ai)}/><path d="M128,-196 L24,-178 L40,-70 L96,-70 Z" ${st(ai)}/>` +
    `<path d="M-100,-70 L100,-70 L112,0 L-112,0 Z" ${st(ai)}/>` +
    `<path d="M0,-66 L0,-4" ${line('stroke-width="4"')}/>` +
    `<ellipse cx="-44" cy="2" rx="30" ry="12" ${st('#fdf6e3')}/><ellipse cx="44" cy="2" rx="30" ry="12" ${st('#fdf6e3')}/>` +
    head({ skin, rx: 98, ry: 98, earR: 17 }) +
    hairCap(ghost ? '#6b7a88' : '#2b2118', 98, 98) +
    topknot(ghost ? '#6b7a88' : '#2b2118', HY - 96) +
    (ghost ? ghostCrown(HY - 60) : '') +
    brows(b, 38, HY - 22, 6) +
    eyes(e, 38) +
    cheeks(60, HY + 32, '#f4a6a0') +
    mouth(m, HY + 46) +
    (sweatOn ? sweat(100) : '');
  return g(inner, o);
}

/* ───────── 家康 ───────── */
export function ieyasu(o = {}) {
  const { e = 'happy', m = 'smile', b = 'none', aL = 22, aR = 22, hold = '', holdL = '', back = false } = o;
  const skin = '#f0c8a0';
  const haori = '#6b705c';
  if (back) {
    return g(
      arm(-1, 16, { sleeve: haori, skin, sx: 92 }) +
        arm(1, 16, { sleeve: haori, skin, sx: 92 }) +
        body({ color: haori, w: 1.3, collar: false }) +
        `<circle cx="0" cy="-96" r="30" ${st('#f6e7b4', 'stroke-width="4"')}/><circle cx="0" cy="-108" r="7" fill="${O}"/><circle cx="-10" cy="-90" r="7" fill="${O}"/><circle cx="10" cy="-90" r="7" fill="${O}"/>` +
        head({ skin, rx: 122, ry: 98, earR: 22 }) +
        `<ellipse cx="0" cy="${HY - 6}" rx="122" ry="94" ${st('#8d8d8d')}/>` +
        topknot('#8d8d8d', HY - 92),
      o,
    );
  }
  const inner =
    arm(-1, aL, { sleeve: haori, skin, sx: 92, hold: holdL }) +
    arm(1, aR, { sleeve: haori, skin, sx: 92, hold }) +
    body({ color: '#a3b18a', inner: '#fff', w: 1.3, obi: '#582f0e' }) +
    `<path d="M-94,-178 Q-140,-80 -128,0 L-62,0 L-40,-178 Z" ${st(haori)}/><path d="M94,-178 Q140,-80 128,0 L62,0 L40,-178 Z" ${st(haori)}/>` +
    `<circle cx="-84" cy="-110" r="17" ${st('#f6e7b4', 'stroke-width="3"')}/><circle cx="84" cy="-110" r="17" ${st('#f6e7b4', 'stroke-width="3"')}/>` +
    head({ skin, rx: 122, ry: 98, earR: 22 }) +
    // たぬき顔：目のまわりをうっすら濃く
    `<ellipse cx="-46" cy="${HY + 6}" rx="34" ry="28" fill="#8a5a44" opacity=".22"/><ellipse cx="46" cy="${HY + 6}" rx="34" ry="28" fill="#8a5a44" opacity=".22"/>` +
    hairCap('#8d8d8d', 122, 98) +
    topknot('#8d8d8d', HY - 96) +
    brows(b, 46) +
    eyes(e, 46) +
    cheeks(84, HY + 34) +
    `<ellipse cx="0" cy="${HY + 28}" rx="10" ry="7" fill="${O}"/>` +
    mouth(m, HY + 54);
  return g(inner, o);
}

/* ───────── 秀次 ───────── */
export function hidetsugu(o = {}) {
  const { e = 'dot', m = 'wavy', b = 'worry', aL = 8, aR = 8, hold = '', sweatOn = true } = o;
  const skin = '#f9e0c7';
  const c = '#b8a1d9';
  const inner =
    arm(-1, aL, { sleeve: c, skin }) +
    arm(1, aR, { sleeve: c, skin, hold }) +
    body({ color: c, inner: '#fff', w: 0.88, obi: '#6d597a' }) +
    head({ skin, rx: 96, ry: 94, earR: 16 }) +
    hairCap('#2b2118', 96, 94) +
    // 立烏帽子
    `<path d="M-44,${HY - 78} Q-50,${HY - 200} -6,${HY - 214} Q46,${HY - 206} 44,${HY - 78} Z" ${st('#2b2118')}/>` +
    `<path d="M-52,${HY - 76} L52,${HY - 76}" ${line('stroke-width="9"')}/>` +
    brows(b, 36) +
    eyes(e, 36) +
    cheeks(58, HY + 32, '#f4a6a0') +
    mouth(m, HY + 46) +
    (sweatOn ? sweat(96) : '');
  return g(inner, o);
}

/* ───────── 信長（あの世から） ───────── */
export function nobunaga(o = {}) {
  const { e = 'dot', m = 'flat', b = 'angry', aL = 20, aR = 20, hold = '' } = o;
  const skin = '#e3ecf3';
  const cape = '#a4161a';
  const inner =
    // 足のかわりに、ゆらゆらした裾
    `<path d="M-90,-170 Q-120,-40 -70,10 Q-40,40 -10,70 Q30,110 90,96 Q40,70 50,30 Q70,-20 96,-60 Q110,-120 90,-170 Z" ${st('#dfe7ee')}/>` +
    `<path d="M-96,-190 Q-150,-70 -120,20 L-66,-10 L-36,-180 Z" ${st(cape)}/><path d="M96,-190 Q150,-80 124,-10 L70,-30 L36,-180 Z" ${st(cape)}/>` +
    arm(-1, aL, { sleeve: '#2b2d42', skin }) +
    arm(1, aR, { sleeve: '#2b2d42', skin, hold }) +
    `<path d="M-60,-176 L0,-100 L60,-176 Z" ${st('#2b2d42')}/>` +
    // 高い襟
    `<path d="M-96,-190 L-70,-250 L-30,-176 Z" ${st(cape)}/><path d="M96,-190 L70,-250 L30,-176 Z" ${st(cape)}/>` +
    head({ skin, rx: 98, ry: 100, earR: 17 }) +
    hairCap('#2b2118', 98, 100) +
    topknot('#2b2118', HY - 98) +
    ghostCrown(HY - 62) +
    brows(b, 38, HY - 22, 6) +
    eyes(e, 38) +
    `<path d="M-8,${HY + 32} Q-30,${HY + 30} -44,${HY + 18} M8,${HY + 32} Q30,${HY + 30} 44,${HY + 18}" ${line('stroke-width="5"')}/>` +
    mouth(m, HY + 52);
  return g(inner, o);
}

export const hitodama = (x, y, s = 1, flip = false) =>
  g(
    `<path d="M0,0 q-34,-10 -30,-40 q4,-28 34,-30 q30,2 30,32 q0,20 -14,34 q-10,12 -8,36 q-16,-14 -12,-32z" fill="#bde0fe" stroke="#5b8fb9" stroke-width="4" opacity=".9"/>`,
    { x, y, s, flip },
  );

/* ───────── 紙芝居のおじさん ───────── */
export function ojisan(o = {}) {
  const { e = 'happy', m = 'open', b = 'up', aL = 14, aR = 14, hold = '', holdL = '' } = o;
  const skin = '#f2c9a1';
  const vest = '#386641';
  const inner =
    arm(-1, aL, { sleeve: '#fdfcf5', skin, hold: holdL }) +
    arm(1, aR, { sleeve: '#fdfcf5', skin, hold }) +
    // シャツとベスト、ズボン
    `<path d="M-70,-178 Q-92,-110 -84,-66 L84,-66 Q92,-110 70,-178 Z" ${st('#fdfcf5')}/>` +
    `<path d="M-70,-178 L-20,-178 L0,-110 L20,-178 L70,-178 Q90,-110 84,-66 L-84,-66 Q-90,-110 -70,-178 Z" ${st(vest)}/>` +
    `<circle cx="0" cy="-90" r="5" fill="#f6e7b4"/>` +
    `<path d="M-84,-66 L84,-66 L80,0 L8,0 L0,-36 L-8,0 L-80,0 Z" ${st('#7f5539')}/>` +
    `<ellipse cx="-44" cy="2" rx="34" ry="13" ${st('#2b2118')}/><ellipse cx="44" cy="2" rx="34" ry="13" ${st('#2b2118')}/>` +
    `<path d="M-12,-176 L0,-160 L12,-176 L8,-150 L-8,-150 Z" ${st('#c1443c')}/>` +
    head({ skin, rx: 104, ry: 94, earR: 20 }) +
    // ハンチング帽
    `<path d="M-104,${HY - 30} Q-100,${HY - 110} 0,${HY - 108} Q104,${HY - 106} 104,${HY - 34} Q40,${HY - 58} -104,${HY - 30} Z" ${st('#9c6644')}/>` +
    `<path d="M-104,${HY - 30} Q-150,${HY - 30} -150,${HY - 12} Q-110,${HY - 4} -60,${HY - 34} Z" ${st('#7f5539')}/>` +
    brows(b, 40, HY - 16) +
    eyes(e, 40, HY + 12) +
    // 丸めがね
    `<circle cx="-40" cy="${HY + 12}" r="27" ${line('stroke-width="4"')}/><circle cx="40" cy="${HY + 12}" r="27" ${line('stroke-width="4"')}/><path d="M-13,${HY + 12} h26" ${line('stroke-width="4"')}/>` +
    cheeks(72, HY + 42) +
    `<path d="M-34,${HY + 46} Q-16,${HY + 30} 0,${HY + 44} Q16,${HY + 30} 34,${HY + 46} Q16,${HY + 54} 0,${HY + 48} Q-16,${HY + 54} -34,${HY + 46} Z" ${st('#bdbdbd', 'stroke-width="4"')}/>` +
    mouth(m, HY + 62);
  return g(inner, o);
}

// 拍子木（手に持たせる）
export const hyoshigi = `<rect x="-12" y="70" width="24" height="96" rx="5" ${st('#d4a373')}/>`;
// 扇
export const fan = `<path d="M0,98 L-60,170 Q0,206 60,170 Z" ${st('#fdf6e3')}/><circle cx="0" cy="150" r="14" fill="#c1443c"/>`;
// 巻物
export const scroll = (label = '') =>
  `<g transform="translate(0,104)"><rect x="-56" y="-22" width="112" height="44" rx="8" ${st('#fdf6e3')}/><rect x="-66" y="-26" width="14" height="52" rx="5" ${st('#7b2d26')}/><rect x="52" y="-26" width="14" height="52" rx="5" ${st('#7b2d26')}/></g>`;
// 筆
export const brush = `<g transform="translate(0,100) rotate(20)"><rect x="-5" y="-70" width="10" height="80" rx="4" ${st('#9c6644', 'stroke-width="4"')}/><path d="M-7,10 Q0,44 7,10 Z" ${st('#2b2118', 'stroke-width="4"')}/></g>`;

/* ───────── 赤ん坊の拾（のちの秀頼） ───────── */
export function baby(o = {}) {
  const { e = 'closed', m = 'smile' } = o;
  const skin = '#fbe3cc';
  const inner =
    `<path d="M-70,-10 Q-90,-110 0,-116 Q90,-110 70,-10 Q0,20 -70,-10 Z" ${st('#fff3b0')}/>` +
    `<path d="M-60,-30 Q0,-70 60,-30" ${line('stroke-width="4"')}/>` +
    gourd(0, -36, 0.7, '#e9b824') +
    g(
      `<circle cx="0" cy="0" r="62" ${st(skin)}/><path d="M-8,-62 q8,-22 16,0" ${line()}/>` +
        eyes(e, 24, 2) +
        cheeks(40, 20) +
        mouth(m, 26),
      { x: 0, y: -140 },
    );
  return g(inner, o);
}

/* ───────── 六つの秀頼 ───────── */
export function hideyori(o = {}) {
  const { e = 'dot', m = 'o', b = 'worry' } = o;
  const skin = '#fbe3cc';
  const inner =
    arm(-1, 10, { sleeve: '#fff3b0', skin }) +
    arm(1, 10, { sleeve: '#fff3b0', skin }) +
    body({ color: '#fff3b0', inner: '#c1443c', w: 0.86, obi: '#e9b824' }) +
    gourd(0, -40, 0.8, '#e9b824') +
    head({ skin, rx: 100, ry: 94, earR: 18 }) +
    `<path d="M-96,${HY - 20} Q-90,${HY - 96} 0,${HY - 96} Q90,${HY - 96} 96,${HY - 20} Q40,${HY - 50} 0,${HY - 50} Q-40,${HY - 50} -96,${HY - 20} Z" ${st('#2b2118')}/>` +
    `<circle cx="0" cy="${HY - 108}" r="18" ${st('#2b2118')}/><path d="M-14,${HY - 96} h28" ${line(`stroke="#c1443c" stroke-width="7"`)}/>` +
    brows(b, 38) +
    eyes(e, 38) +
    cheeks(60, HY + 32) +
    mouth(m, HY + 46);
  return g(inner, o);
}
