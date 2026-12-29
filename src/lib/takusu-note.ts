/**
 * わが子を託すノート（/apps/takusu-note/）の問いと、書き出しの組み立て。
 *
 * 画面（src/pages/apps/takusu-note/index.astro）から使う。保存は端末の中だけで、
 * ここにあるのは「何を聞くか」と「書いたものをどんな文にして渡すか」。
 *
 * 問いの骨組みは、配布テンプレート oya-iru-wiki（日記からつくる、わが子のバイブル）の
 * 「こえ」「せんたく」の型から取っている。「あったこと」と「おもったこと」を分けるのも同じ。
 */

export interface Question {
  id: string;
  /** 冊子と書き出しに出す短い見出し */
  short: string;
  /** 画面で尋ねる文 */
  text: string;
  /** 「たとえば」の例 */
  example: string;
  /** 答えを書く欄の見出し。問いごとに、何を書けばよいかが分かる言葉にする */
  answerLabel: string;
  /** 見出しの横に添える短い手引き */
  answerHint: string;
  /** 2つ目の欄（親の思い）の見出し。なければ THOUGHT_LABEL */
  thoughtLabel?: string;
}

/** 2つ目の欄のふつうの見出しと、欄の中の薄い文字 */
export const THOUGHT_LABEL = '支援する人に伝えておきたいこと';
export const THOUGHT_PLACEHOLDER = 'こうしてほしい、こう受けとめてほしい、ということがあれば';

export interface Theme {
  key: string;
  title: string;
  sub: string;
  questions: Question[];
}

export const THEMES: Theme[] = [
  {
    key: 'koe',
    title: '気持ちの伝え方',
    sub: '「いいよ」「いや」をどう表すか',
    questions: [
      {
        id: 'q1',
        short: '「嬉しい」「いいよ」の表し方',
        text: 'お子さんは「嬉しい」「いいよ」を、どう表しますか。',
        example: '声が高くなる、手をたたく、その物をじっと見る、自分から近づく',
        answerLabel: '嬉しい時、「いいよ」の時の様子',
        answerHint: '声・表情・仕草など、見たままを',
      },
      {
        id: 'q2',
        short: '「いや」「やめて」の表し方',
        text: 'お子さんは「いや」「やめて」を、どう表しますか。',
        example: 'その場を離れる、耳をふさぐ、黙ってしまう、同じ言葉を繰り返す',
        answerLabel: 'いやな時、やめてほしい時の様子',
        answerHint: '声・表情・仕草など、見たままを',
      },
      {
        id: 'q3',
        short: '読み違えやすい仕草',
        text: '周りの人が読み違えやすい仕草はありますか。',
        example: '笑っていても困っていることがある、「うん」と言うが分かっていないことがある',
        answerLabel: '読み違えやすい仕草と、本当の気持ち',
        answerHint: '「こう見えるが、実はこう」の形で',
      },
    ],
  },
  {
    key: 'erabu',
    title: '選ぶ時',
    sub: 'どう見せると選びやすいか',
    questions: [
      {
        id: 'q4',
        short: '選びやすい見せ方',
        text: 'どう見せると、自分で選びやすいですか。',
        example: '実物を2つ並べる、写真で見せる、一度やってみてから聞く',
        answerLabel: '選びやすい見せ方',
        answerHint: 'うまくいったやり方を',
      },
      {
        id: 'q5',
        short: '最近、自分で選んだこと',
        text: '最近、お子さんが自分で選んだこと、決めたことを1つ教えてください。',
        example: '着る服、おやつ、休みの日の行き先。小さなことで構いません',
        answerLabel: '自分で選んだこと',
        answerHint: 'いつ、何を、どう選んだか',
      },
    ],
  },
  {
    key: 'kurashi',
    title: '普段の暮らし',
    sub: '落ち着くもの、苦手なもの',
    questions: [
      {
        id: 'q6',
        short: '落ち着くもの、過ごし方',
        text: 'これがあると落ち着く、という物や過ごし方は何ですか。',
        example: 'いつものタオル、決まった音楽、寝る前の順番',
        answerLabel: '落ち着く物や過ごし方',
        answerHint: '物の名前や、いつもの順番など',
      },
      {
        id: 'q7',
        short: '苦手なこと、その時の収め方',
        text: '苦手なこと、崩れやすい場面は何ですか。その時、どうすると収まりますか。',
        example: '大きな音、急な予定の変更。静かな部屋で10分待つと落ち着く',
        answerLabel: '苦手なことと、その時の収め方',
        answerHint: 'どんな場面で、どうすると落ち着くか',
      },
    ],
  },
  {
    key: 'kigakari',
    title: '気がかりなこと',
    sub: '周りから言われたこと、心配な行動',
    questions: [
      {
        // id は足した順（q12・q13）。並びは THEMES の順で決まる
        id: 'q12',
        short: '学校の先生や事業所の人から言われたこと',
        text: '学校の先生や事業所の人から、お子さんのことで指摘を受けたことはありますか。',
        example: '集団の中で落ち着かないと言われた。家ではそういうことがないので驚いた',
        answerLabel: '指摘を受けたこと',
        answerHint: 'いつ頃、誰から、どんなことを',
        thoughtLabel: '親として、どう受けとめたか',
      },
      {
        id: 'q13',
        short: '行動で心配なこと',
        text: 'お子さんの行動で、心配なことはありますか。',
        example: '急に走り出す、自分の頭をたたく、物を口に入れる、夜に眠らない',
        answerLabel: '心配な行動と、起きやすい場面',
        answerHint: 'どんな時に、どんなことが起きるか',
      },
    ],
  },
  {
    key: 'kimeta',
    title: '親が決めてきたこと',
    sub: '何を、なぜそう決めたか',
    questions: [
      {
        id: 'q8',
        short: '親として決めたことと、その理由',
        text: 'お子さんのことで、親として決めてきたことを1つ教えてください。なぜ、そう決めましたか。',
        example: '通う場所、病院や薬、お金の管理、住まいのこと',
        answerLabel: '決めたことと、その理由',
        answerHint: '何を、なぜそう決めたか',
        thoughtLabel: '今、振り返って思うこと',
      },
      {
        id: 'q9',
        short: '本人の希望どおりにしなかったことと、その理由',
        text: 'お子さんの希望どおりにしなかったことはありますか。その理由は何でしたか。',
        example: '一人で出かけたがったが、道を渡る時がまだ心配で付き添った',
        answerLabel: '希望どおりにしなかったことと、その理由',
        answerHint: '本人は何を望み、なぜそうしなかったか',
        thoughtLabel: '今、振り返って思うこと',
      },
    ],
  },
  {
    key: 'takusu',
    title: '託したいこと',
    sub: 'これだけは変えないでほしい',
    questions: [
      {
        id: 'q10',
        short: 'これだけは変えないでほしいこと',
        text: 'これだけは変えないでほしい、ということは何ですか。',
        example: '毎週の外出、呼び方、食事の時の決まりごと',
        answerLabel: '変えないでほしいこと',
        answerHint: 'いくつでも構いません',
      },
      {
        id: 'q11',
        short: '親の次に、この子をよく知っている人',
        text: 'あなたの次に、お子さんのことをよく知っているのは誰ですか。',
        example: 'きょうだい、祖父母、長く関わっている支援者',
        answerLabel: 'よく知っている人',
        answerHint: 'お名前でなく、続柄や立場で構いません',
      },
    ],
  },
];

export const ALL_QUESTIONS: Question[] = THEMES.flatMap((t) => t.questions);

/**
 * ノート1冊ぶんの決まりごと。画面（src/components/apps/NoteApp.astro）は、これを受け取って動く。
 * 「わが子を託すノート」と「もしもの時のノート」は、問いと言葉が違うだけで、作りは同じ。
 */
export interface Book {
  /** 保存するファイルの名前の頭と、保存したファイルの見分けに使う */
  id: string;
  /** 端末の中の置き場所の名前（localStorage のキー） */
  storeKey: string;
  title: string;
  /** はじめの画面の最初の一文 */
  lead: string;
  /** はじめの画面に出す注意書き（なければ出さない） */
  caution?: string;
  themes: Theme[];
  /** 2つ目の欄のふつうの見出しと、欄の中の薄い文字 */
  thoughtLabel: string;
  thoughtPlaceholder: string;
  /** 問いに専用の見出し（thoughtLabel）がある時の、欄の中の薄い文字 */
  ownThoughtPlaceholder: string;
  /** 冊子で、2つ目の欄の中身の頭に付ける言葉 */
  thoughtPrefix: string;
  /** 冊子の表紙に入れる名前の欄 */
  nameFields: { key: 'childName' | 'writer'; label: string; example: string }[];
  /** 「冊子にする」の説明 */
  bookletIntro: string;
  bookletTitle: (note: Note) => string;
  bookletMeta: (note: Note) => string;
  bookletFoot: string;
  /** 「日記からつくる、わが子のバイブル」の形で書き出せるか */
  diary: boolean;
  /** 1つのまとまりだけを1枚にして渡す（「最初の1日」など）。なければ出さない */
  quick?: { themeKey: string; heading: string; text: string; button: string; title: string };
  /** 「冊子にする」の画面の下に出す、関連する案内（なければ出さない） */
  more?: { heading: string; text: string; href: string; label: string };
  /** 写真を付ける所に出す一言 */
  photoHint: string;
  /** はじめの画面の下に出す、戻り先 */
  back: { href: string; label: string };
}

export const TAKUSU: Book = {
  id: 'takusu-note',
  storeKey: 'takusu-note-v1',
  title: 'わが子を託すノート',
  lead: 'お子さんのことを、話して残すノートです。1つ答えるのに2〜3分。今日は1つだけでも大丈夫です。',
  themes: THEMES,
  thoughtLabel: THOUGHT_LABEL,
  thoughtPlaceholder: THOUGHT_PLACEHOLDER,
  ownThoughtPlaceholder: '親としての今の気持ち',
  thoughtPrefix: '親の思い',
  nameFields: [
    { key: 'childName', label: 'お子さんの呼び名', example: 'そら' },
    { key: 'writer', label: '書いた人', example: '母' },
  ],
  bookletIntro: '書いたものを1つの冊子（PDF）にして、LINE やメールで支援する人に送れます。表紙に入れる名前は、書かなくても構いません。',
  bookletTitle: (note) => (note.childName.trim() ? `${note.childName.trim()}さんのこと` : 'わが子のこと'),
  bookletMeta: (note) => `親が書いた記録です${note.writer.trim() ? `（書いた人：${note.writer.trim()}）` : ''}`,
  bookletFoot: '書いた日の様子です。本人は変わっていきます。今の気持ちは、いつも本人に確かめてください。「親の思い」は親の受けとめで、本人の事実とは分けて書いてあります。',
  diary: true,
  photoHint: 'お気に入りの物、落ち着く場所、薬など、見れば分かるものを撮って付けられます。',
  back: { href: '/members/my-note/', label: '会員ページへ戻る' },
};

const questionsOf = (book: Book): Question[] => book.themes.flatMap((t) => t.questions);

/**
 * 1つの問いへの答え1件。fact＝あったこと、thought＝おもったこと。
 * 1つの問いに、いくつでも書ける（希望どおりにしなかったことは1つとは限らない）。
 */
export interface Answer {
  fact: string;
  thought: string;
  /** 最後に書いた時刻（ミリ秒） */
  ts: number;
  /** 付けた写真の番号。写真そのものは端末の別の置き場所（src/lib/note-photos.ts）にある */
  photos?: string[];
}

/** 文か写真が、1つでも入っているか */
export function hasContent(a: Answer): boolean {
  return a.fact.trim() !== '' || a.thought.trim() !== '' || (a.photos?.length ?? 0) > 0;
}

/** ノートに付いている写真の番号を、すべて集める */
export function photoIdsOf(note: Note): string[] {
  return Object.values(note.answers).flatMap((list) => list.flatMap((a) => a.photos ?? []));
}

export interface Note {
  /** お子さんの呼び名（冊子の表紙に出す。空でもよい） */
  childName: string;
  /** 書いた人（「母」「父」など。空でもよい） */
  writer: string;
  answers: Record<string, Answer[]>;
}

export const STORE_KEY = 'takusu-note-v1';

export function emptyNote(): Note {
  return { childName: '', writer: '', answers: {} };
}

function readAnswer(a: unknown): Answer | null {
  if (!a || typeof a !== 'object') return null;
  const ar = a as Record<string, unknown>;
  const fact = typeof ar.fact === 'string' ? ar.fact : '';
  const thought = typeof ar.thought === 'string' ? ar.thought : '';
  const ts = typeof ar.ts === 'number' && Number.isFinite(ar.ts) ? ar.ts : 0;
  const photos = Array.isArray(ar.photos) ? ar.photos.filter((p): p is string => typeof p === 'string' && p !== '') : [];
  const answer: Answer = photos.length ? { fact, thought, ts, photos } : { fact, thought, ts };
  return hasContent(answer) ? answer : null;
}

/**
 * 保存されていた値や、保存用のファイルの中身を、壊れていても落ちない形で読む。
 * 1つの問いに1件だけだった頃の形（配列でない）も読める。
 */
export function parseNote(raw: unknown, book: Book = TAKUSU): Note {
  const note = emptyNote();
  if (!raw || typeof raw !== 'object') return note;
  const r = raw as Record<string, unknown>;
  if (typeof r.childName === 'string') note.childName = r.childName.slice(0, 40);
  if (typeof r.writer === 'string') note.writer = r.writer.slice(0, 40);
  const answers = r.answers;
  if (answers && typeof answers === 'object') {
    for (const q of questionsOf(book)) {
      const v = (answers as Record<string, unknown>)[q.id];
      const list = (Array.isArray(v) ? v : [v]).map(readAnswer).filter((a): a is Answer => a !== null);
      if (list.length) note.answers[q.id] = list;
    }
  }
  return note;
}

/** 中身が空になった答えを取り除く（書いて消した時など） */
export function pruneEmpty(note: Note): void {
  for (const id of Object.keys(note.answers)) {
    const kept = note.answers[id].filter(hasContent);
    if (kept.length) note.answers[id] = kept;
    else delete note.answers[id];
  }
}

/** その問いに書いてある答え（空のものは除く） */
export function entriesOf(note: Note, id: string): Answer[] {
  return (note.answers[id] ?? []).filter(hasContent);
}

export function isAnswered(note: Note, id: string): boolean {
  return entriesOf(note, id).length > 0;
}

export function answeredCount(note: Note, questions: Question[] = ALL_QUESTIONS): number {
  return questions.filter((q) => isAnswered(note, q.id)).length;
}

/** まだ書いていない最初の問い。全部書いてあれば null */
export function nextUnanswered(note: Note, book: Book = TAKUSU): Question | null {
  return questionsOf(book).find((q) => !isAnswered(note, q.id)) ?? null;
}

export function fmtDateJa(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export function fmtDateIso(ts: number): string {
  const d = new Date(ts);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** 話して入れた文は改行や空白がまちまちなので、1行にそろえる */
function oneLine(s: string): string {
  return s.replace(/\s*\n+\s*/g, ' ').trim();
}

/**
 * 「日記からつくる、わが子のバイブル」（oya-iru-wiki）の日記の書式で書き出す。
 * 書いた日ごとに「## 日付 / ### あったこと / ### おもったこと」。
 * 見出しの言葉は、あちらの書式（templates/日記.md）のまま変えない。
 */
export function toDiaryMarkdown(note: Note): string {
  const byDate = new Map<string, { facts: string[]; thoughts: string[] }>();
  for (const q of ALL_QUESTIONS) {
    for (const a of entriesOf(note, q.id)) {
      const date = fmtDateIso(a.ts || Date.now());
      const day = byDate.get(date) ?? { facts: [], thoughts: [] };
      if (a.fact.trim()) day.facts.push(`- （${q.short}）${oneLine(a.fact)}`);
      if (a.thought.trim()) day.thoughts.push(`- （${q.short}）${oneLine(a.thought)}`);
      byDate.set(date, day);
    }
  }
  const dates = [...byDate.keys()].sort();
  const parts = dates.map((date) => {
    const day = byDate.get(date)!;
    return [
      `## ${date}`,
      '',
      '### あったこと',
      ...(day.facts.length ? day.facts : ['- ']),
      '',
      '### おもったこと',
      ...(day.thoughts.length ? day.thoughts : ['- ']),
    ].join('\n');
  });
  return parts.join('\n\n') + (parts.length ? '\n' : '');
}

/** 保存用のファイル（機種を替える時などに自分あてに送っておくもの）。そのまま読み戻せる */
export function toBackupJson(note: Note, book: Book = TAKUSU, photos: Record<string, string> = {}): string {
  // photos は、写真の番号から中身（data: で始まる文字列）への対応。写真がなければ入れない
  const body = Object.keys(photos).length ? { app: book.id, version: 3, note, photos } : { app: book.id, version: 2, note };
  return JSON.stringify(body, null, 2);
}

/** 保存用のファイルに入っている写真（番号から中身への対応）。なければ空 */
export function photosFromBackup(text: string, book: Book = TAKUSU): Record<string, string> {
  try {
    const parsed = JSON.parse(text);
    if (!parsed || parsed.app !== book.id || !parsed.photos || typeof parsed.photos !== 'object') return {};
    const out: Record<string, string> = {};
    for (const [id, data] of Object.entries(parsed.photos)) {
      if (typeof data === 'string' && data.startsWith('data:image/')) out[id] = data;
    }
    return out;
  } catch {
    return {};
  }
}

/** 保存用のファイルの中身を読む。このノートのものでなければ null */
export function fromBackupJson(text: string, book: Book = TAKUSU): Note | null {
  try {
    const parsed = JSON.parse(text);
    if (!parsed || parsed.app !== book.id || !parsed.note) return null;
    return parseNote(parsed.note, book);
  } catch {
    return null;
  }
}
