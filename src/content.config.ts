import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { OMOI_THEME_KEYS, OMOI_RELATION_KEYS } from './lib/omoi';
import { THEME_KEYS } from './lib/themes';
import { SCENE_KEYS, STATUS_KEYS } from './lib/topic-scenes';
import { FUSEN_CAT_KEYS, FUSEN_STAGE_KEYS, FUSEN_SVC_KEYS } from './lib/fusen';

// Themes for the cross-corner related-reading block (src/lib/themes.ts). Shared by topics and both contribution corners.
const themes = z.array(z.enum(THEME_KEYS)).default([]);

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    // 研修会＝nest News の「研修会」コーナー（/news/training/）に並び、News 一覧には出ない
    tag: z.enum(['お知らせ', 'イベント', '事業所', 'メディア', '研修会']).default('お知らせ'),
    // 研修会の記事のうち、参加者を募る案内など News 一覧・トップにも並べたいものは true（研修会コーナーにも残る）
    showInNews: z.boolean().default(false),
    image: z.string().optional(),
    // イベントが満席になったら true。一覧の題名の頭と記事ページに「満席」を目立つ形で出す
    soldOut: z.boolean().default(false),
    // イベントの告知記事に書く開催日。翌日からは記事ページに「終了しました」と出る（src/lib/event-news.ts）
    eventDate: z.coerce.date().optional(),
    // 開催報告の記事に書く、告知記事の id（ファイル名から .md を除いたもの）。告知の冒頭に報告への案内が出る
    reportOf: z.string().optional(),
    // true にすると、就労継続支援B型のページ（/b-type/）の「日々の活動」にも並ぶ（src/lib/b-type-activities.ts）
    bType: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const aiTips = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ai-tips' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // 公開後に中身を手直ししたとき（AIの画面が変わった等）。記事ページの日付の横に「◯◯ 更新」と出る
    updated: z.coerce.date().optional(),
    summary: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    // 記事ページの見出しだけ、行ごとに折り返しを固定したいとき（一覧や <title> は title をそのまま使う）。
    // 1要素＝1行。行の中を「|」で区切ると文節になり、狭い画面ではその境目でしか折れない。
    titleLines: z.array(z.string()).optional(),
    // 一覧の棚分け用。anshin=あんしん編 / series=相棒編・連載本編 / practice=相棒編・実践編 /
    // aibou=相棒編・読みもの / dougu=特集・道具の入手コーナー / haiyu=特集・AIは俳優。未指定は便利ワザ編
    kind: z.enum(['series', 'practice', 'anshin', 'aibou', 'dougu', 'haiyu']).optional(),
    // 棚（kind）とは別の「特集への併載」。記事は元の棚に残したまま、特集ブロックにも並ぶ。
    // 特集専属の記事は kind に特集名を持ち、series は不要（kind===特集名 も特集ブロックに入る）
    // oshieru=特集・AIさんに、教える（好きな分野から入る。読者が先生、AIが新人）
    // kiroku=特集・撮るだけじゃ、もったいない（なんでも箱 raw に放り込み、AIが仕分けて糸を張る）
    // onegai=特集・こんな風にお願いするといいよ（うまくいった頼み方を一つずつ。常設型で「全N回」と数えない）
    // zentaizo=特集・AIさんの全体像（総論1本＋Claude／ChatGPT・Codex／Gemini・Antigravity を、同じ事務所のたとえで1本ずつ）
    series: z.array(z.enum(['dougu', 'haiyu', 'google', 'asobi', 'genko', 'ronbun', 'oshieru', 'kiroku', 'onegai', 'zentaizo'])).optional(),
  }),
});

// トピック：法律・制度の改正を解説する常設コーナー（/topics/）
const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    // 記事ページの見出しだけ折り返しを固定したいとき。1要素＝1行、行の中を「|」で区切ると文節になり、狭い画面ではその境目でしか折れない
    titleLines: z.array(z.string()).optional(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    themes,
    // 一覧の「暮らしの場面から選ぶ」ボタン（src/lib/topic-scenes.ts）。1〜3個
    scenes: z.array(z.enum(SCENE_KEYS)).default([]),
    // decided＝決まったこと／proposed＝まだ案の段階。一覧と記事の頭に札が出る。案が決まったら書き換える
    status: z.enum(STATUS_KEYS).optional(),
    // 札の横に出す「いつから」。例：「2027年4月1日から」「2027年4月の改定に向けて」
    effective: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// 週刊・制度の付箋：トピックで1本に選ばなかった制度の動きを、付箋にして並べる週刊のコーナー（/fusen/）
// 1号＝1ファイル（<発行日>.yaml）。書き方と毎週の手順は docs/fusen-runbook.md
const fusen = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/fusen' }),
  schema: z.object({
    // 取り上げた期間（この間に出た資料）
    from: z.coerce.date(),
    to: z.coerce.date(),
    // 調べた日。ボードの下に出る
    checked: z.coerce.date(),
    draft: z.boolean().default(false),
    // 多くても12枚ほどに。動きの少ない週は少ない枚数のまま出す（水増ししない）
    notes: z
      .array(
        z.object({
          cat: z.enum(FUSEN_CAT_KEYS),
          svc: z.array(z.enum(FUSEN_SVC_KEYS)).min(1),
          date: z.string(),
          org: z.string(),
          title: z.string(),
          // 付箋の表に出す札。案を「決まった」と読まれないために必ず書く
          stage: z.enum(FUSEN_STAGE_KEYS),
          body: z.array(z.string()).min(1).max(3),
          // 原文（一次情報）。AIが中身を読んでいない資料は付箋にしない
          links: z.array(z.object({ label: z.string(), url: z.string().url() })).min(1),
          topic: z.string().optional(),
        }),
      )
      .min(1)
      .max(15),
  }),
});

// 意思決定支援ページの「寄稿」：外部・内部の執筆者による読みもの（/sudachi/decision-support/<slug>/）
const decisionSupport = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/decision-support' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    author: z.string(),
    // 肩書き・所属（署名行で author の前に表示）
    authorTitle: z.string().optional(),
    themes,
    draft: z.boolean().default(false),
  }),
});

// 親なき後ページの「寄稿」：外部・内部の執筆者による読みもの（/post-parent/column/<slug>/）
const postParentColumn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/post-parent' }),
  schema: z.object({
    title: z.string(),
    // 副題（記事ページの題の下に「― 副題 ―」として表示）
    subtitle: z.string().optional(),
    // 題の折り返しを固定したいとき。1要素＝1行、行の中を「|」で区切ると文節になり、狭い画面ではその境目でしか折れない
    titleLines: z.array(z.string()).optional(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    author: z.string(),
    // 肩書き・所属（署名行で author の前に表示）
    authorTitle: z.string().optional(),
    themes,
    draft: z.boolean().default(false),
  }),
});

// グループホームのページの「読みもの」：グループホームの暮らしにかかわる調べもの・報告（/group-home/column/<slug>/）
const groupHomeColumn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/group-home' }),
  schema: z.object({
    title: z.string(),
    // 副題（記事ページの題の下に「― 副題 ―」として表示）
    subtitle: z.string().optional(),
    // 題の折り返しを固定したいとき。1要素＝1行、行の中を「|」で区切ると文節になり、狭い画面ではその境目でしか折れない
    titleLines: z.array(z.string()).optional(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// 親なき後ページの「私の想い」：家族から寄せられた想い（編集部が確認して掲載。/post-parent/omoi/）
// ※ src/content/post-parent/ の下に置くとコラムに混ざるため、別ディレクトリにする
const postParentOmoi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/post-parent-omoi' }),
  schema: z.object({
    theme: z.enum(OMOI_THEME_KEYS),
    relation: z.enum(OMOI_RELATION_KEYS),
    ageRange: z.string().optional(),
    // 見出し（任意）。編集部が投稿者の了承を得て付ける
    title: z.string().min(1).optional(),
    // ペンネームか「匿名」のみ。実名は載せない
    penName: z.string().min(1).default('匿名'),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, aiTips, topics, fusen, decisionSupport, postParentColumn, postParentOmoi, groupHomeColumn };
