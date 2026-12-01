import { describe, it, expect } from 'vitest';
import { contentWords } from '~/lib/search-terms';

describe('contentWords', () => {
  it('drops particles between content words', () => {
    expect(contentWords('体の権利')).toBe('体 権利');
    expect(contentWords('身体拘束の廃止')).toBe('身体拘束 廃止');
    expect(contentWords('障害のある子')).toBe('障害 子');
    expect(contentWords('木町家のお弁当')).toBe('木町家 お弁当');
  });

  it('drops particles after a hiragana word of three or more letters', () => {
    expect(contentWords('すだちの家')).toBe('すだち 家');
    expect(contentWords('わたしの想い')).toBe('わたし 想い');
  });

  it('drops trailing function words and polite endings', () => {
    expect(contentWords('nestについて')).toBe('nest');
    expect(contentWords('意思決定支援とは')).toBe('意思決定支援');
    expect(contentWords('グループホームに入りたい')).toBe('グループホーム 入り');
    expect(contentWords('成年後見について知りたい')).toBe('成年後見 知り');
    expect(contentWords('利用できるサービスはありますか？')).toBe('利用 サービス');
    expect(contentWords('相談したいです')).toBe('相談');
    expect(contentWords('お金のこと')).toBe('お金');
  });

  it('keeps adjectives', () => {
    expect(contentWords('やさしい日本語')).toBe('やさしい日本語');
    expect(contentWords('楽しいイベント')).toBe('楽しいイベント');
  });

  it('leaves words alone when the particle-looking letter is part of the word', () => {
    expect(contentWords('ひきこもり')).toBe('ひきこもり');
    expect(contentWords('きまちや')).toBe('きまちや');
    expect(contentWords('親なき後')).toBe('親なき後');
    expect(contentWords('教えてAIさん')).toBe('教えてAIさん');
    expect(contentWords('お知らせ')).toBe('お知らせ');
    expect(contentWords('いつでも帰ってこられる')).toBe('いつでも帰ってこられる');
  });

  it('keeps the words the reader separated with spaces', () => {
    expect(contentWords('グループホーム　費用')).toBe('グループホーム 費用');
    expect(contentWords('  成年後見 の 手続き ')).toBe('成年後見 の 手続き');
  });

  it('returns the input when nothing would remain', () => {
    expect(contentWords('の')).toBe('の');
    expect(contentWords('')).toBe('');
  });
});
