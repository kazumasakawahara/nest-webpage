// トピック一覧（/topics/）の「暮らしの場面から選ぶ」ボタンと、記事に付ける札。
// 記事の frontmatter に scenes（場面）・status（決まったこと／まだ案）・effective（いつから）を書くと、一覧と記事の頭に出る。
// 場面は読む人が「うちの子の暮らしのどこの話か」で選ぶためのもの。法律の分野（themes）とは別に持つ。
// 場面を増やすときはここに足す。ボタンが2段を超えると選びにくくなるので、少なく保つ。

export const SCENE_KEYS = ['grouphome', 'hataraku', 'soudan', 'iryo', 'kouken', 'kenri'] as const;
export type Scene = (typeof SCENE_KEYS)[number];

export const SCENE_LABELS: Record<Scene, string> = {
  grouphome: 'グループホームで暮らす',
  hataraku: '日中の働く場（B型など）',
  soudan: '相談支援・計画',
  iryo: '医療的ケア',
  kouken: '成年後見・お金',
  kenri: '権利を守る',
};

// decided＝法律や報酬がもう決まっている。proposed＝審議会などで案が出ている段階（決まったら decided に書き換える）
export const STATUS_KEYS = ['decided', 'proposed'] as const;
export type TopicStatus = (typeof STATUS_KEYS)[number];

export const STATUS_LABELS: Record<TopicStatus, string> = {
  decided: '決まったこと',
  proposed: 'まだ案の段階',
};

/** 記事が1本以上ある場面だけを、SCENE_KEYS の順で、本数つきで返す（一覧のボタン用） */
export function sceneCounts(entries: { scenes: readonly Scene[] }[]): { key: Scene; label: string; count: number }[] {
  return SCENE_KEYS.map((key) => ({
    key,
    label: SCENE_LABELS[key],
    count: entries.filter((e) => e.scenes.includes(key)).length,
  })).filter((s) => s.count > 0);
}

/**
 * 検索の索引（Pagefind）が無いとき（astro dev など）の代わりの探し方。
 * 空白で区切ったことばを、題と要約がすべて含んでいれば当たり。
 */
export function matchesAllWords(text: string, term: string): boolean {
  const words = term.split(/\s+/u).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = text.toLowerCase();
  return words.every((w) => haystack.includes(w.toLowerCase()));
}
