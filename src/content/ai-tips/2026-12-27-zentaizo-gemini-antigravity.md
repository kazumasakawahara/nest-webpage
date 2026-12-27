---
title: Gemini と Antigravity の全体像 ― 相談は Gemini、任せる仕事は Antigravity
date: 2026-12-27
summary: Google のAIには、Gemini、Antigravity、Gemini CLI と似た名前がいくつもあって、どれが何をするものか分かりにくくなっています。そこで全体を「仕事を頼める事務所」にたとえ、会員証、窓口、作業場と道具、頭脳の4段に分けて整理しました。相談や資料作りは Gemini アプリ、開発や自動化は Antigravity、という見取り図です。製品の情報は、2026年12月27日に Google の公式ページで確認した内容です。
draft: true
kind: aibou
series: [zentaizo]
titleLines: ["Gemini と Antigravity の|全体像", "相談は Gemini、|任せる仕事は Antigravity"]
---

Google のAIを使ってみようとすると、名前の多さに戸惑います。Gemini、Gemini アプリ、Gemini CLI、Antigravity、Jules。どれが相談の相手で、どれが作業を任せる相手なのか、名前だけでは見分けがつきません。

私もそうでした。そこで公式の案内を読み、ひとつの例えで並べ直してみました。**Google のAIは、「仕事を頼める事務所」だと思うと見通せます。** 会員証で入り、窓口を選び、作業場で道具を使って仕事が進み、奥で頭脳が考えます。以下、その4段を上から順に書きます。

<div class="qa">
  <div class="qa__row qa__row--me">
    <div class="qa__avatar">🙂</div>
    <p class="qa__bubble">Gemini は使ったことがあるけれど、Antigravity というのは別のAIなの？</p>
  </div>
  <div class="qa__row qa__row--ai">
    <div class="qa__avatar">🤖</div>
    <p class="qa__bubble">同じ事務所の、別の窓口です。<strong>相談や資料作りの窓口が Gemini アプリ、開発や自動化の窓口が Antigravity</strong>です。</p>
  </div>
  <div class="qa__row qa__row--me">
    <div class="qa__avatar">🙂</div>
    <p class="qa__bubble">会員登録は、別々に要るのかな。</p>
  </div>
  <div class="qa__row qa__row--ai">
    <div class="qa__avatar">🤖</div>
    <p class="qa__bubble">会員証は一枚で足ります。同じ Google アカウントと同じプランで、どちらの窓口も使えます。</p>
  </div>
</div>

<div class="callout">
  <span class="callout__label">🧭 読む前に</span>
  <p>製品の名前、機能、価格は、2026年12月27日に Google の公式ページで確認した内容です。AIの製品は入れ替わりが早いので、使う前に公式の案内も見てください。Claude や ChatGPT にも同じ骨格があります。この記事は Google の例で説明し、最後に3社の対応表を置きます。</p>
</div>

## 骨格は、会員証・窓口・作業場と道具・頭脳の4段

事務所の入口で見せるのが、会員証です。Google の場合は、Gmail やカレンダーと同じ Google アカウントがそれにあたります。アカウントには役目が二つあります。Google のサーバーを使う資格であること。そして、やり取りの履歴や登録した道具をしまっておく、専用ロッカーであることです。

入口を通ると、窓口があります。何を頼むかで、Gemini アプリか Antigravity かを選びます。その先に、作業場と道具があります。仕事を動かす場所は、手元のパソコンか、インターネットの向こう側（クラウド）のどちらかです。

いちばん奥にいるのが頭脳です。AIの世界では、考える役のことを「モデル」と呼びます。モデルは、通常は Google のサーバーにあります。

<figure class="mockup mockup--wide">
  <img src="/images/ai-tips/zentaizo-gemini-1-kokkaku.svg" alt="上から下へ4つの箱が並ぶ図。1段目は「会員証：Google アカウント（利用資格と、専用ロッカー）」、2段目は「窓口：Gemini アプリ か Antigravity（何を頼むかで選ぶ）」、3段目は「作業場と道具：手元のパソコン か クラウド（どこで動かすかで、使える道具が変わる）」、4段目は「頭脳：モデル（考えるのは Google のサーバー）」。3段目と4段目の間は、行き来する両向きの矢印でつながっている。" width="640" height="400" loading="lazy" decoding="async" />
  <figcaption>▲ 事務所の4段。上から順に通っていく</figcaption>
</figure>

頭脳には種類があり、使えるものはプランで変わります。Antigravity で選べるモデルは、次の4つです。「位置づけ」は公式の説明によります。

| モデル | 位置づけ | プラン |
|---|---|---|
| Gemini Carbon | 最も強い推論。複雑な開発、知識労働、科学 | Pro、Ultra |
| Gemini Neon | 最先端の水準で、仕事を速く仕上げる | Pro、Ultra |
| Gemini Helium | 速さと効率。大量の処理、日常の仕事 | すべて（無料を含む） |
| Gemini Hydrogen | 先端の知能を、だれにでも。日々の開発と、任せる仕事に向けた速さと効率 | すべて（無料を含む） |

有料プランでは、Google 以外のモデル（Claude Sonnet 5.5、Claude Opus 5.5）も選べます。個人向けのプランと月額（日本向けの表示）は、次のとおりです。

| プラン | 月額 | Antigravity での扱い |
|---|---|---|
| 無料 | 0円 | Helium と Hydrogen。上限は週単位 |
| Google AI Plus | 725円 | 無料と同じ扱い |
| Google AI Pro | 2,900円 | Neon、Carbon も使える。上限は5時間ごとに回復 |
| Google AI Ultra | 14,500円から | 最も高い上限 |

価格は、2026年12月27日に公式のプラン案内ページに表示されていた金額です。いつからこの価格なのかは、ページからは確認できませんでした。

<div class="callout">
  <span class="callout__label">🪪 職場のアカウントは別扱いです</span>
  <p>上の表は、個人の Google アカウントの話です。職場で配られる Google Workspace のアカウントは別扱いで、標準の契約には Antigravity の利用枠が含まれません。使うには、使った分だけ支払う契約か、チーム・企業向けのプランが要ります。</p>
</div>

## 窓口は2つ。相談は Gemini アプリ、任せる仕事は Antigravity

窓口は、実質2つです。ひとつめの Gemini アプリは、相談、調べもの、資料作りの窓口です。Web、スマートフォン、Mac と Windows のデスクトップアプリがあります。

Gemini アプリの使い方は、会話だけではなくなってきました。聞いて答えをもらうのが会話です。これに対して、用事を預けて進めてもらう使い方を「エージェント」と呼びます。代わりに動いてくれる係、という意味です。2026年12月14日には、複数の用事を並行して任せる「Gemini エージェント」が告知されました（まず米国などで、英語から）。翌15日には、Mac 版でパソコンを操作する機能の無料開放と、手元のフォルダをつないでファイルを作る機能が告知されています。

ふたつめの Antigravity は、開発や自動化の窓口です。公式は「コーディングと知識労働のための、Gemini を使ったエージェントの基盤」と説明しています。Claude でいえば Claude Code、ChatGPT でいえば Codex にあたる製品です。

<figure class="mockup mockup--wide">
  <img src="/images/ai-tips/zentaizo-gemini-2-madoguchi.svg" alt="上の段に2つの箱。左は「Gemini アプリ（相談・調べもの・資料作り）」、右は「Antigravity（開発・自動化）」。Gemini アプリから下へ矢印が2本出て、「会話（聞いて答えを得る）」と「エージェント（仕事を任せる）」につながる。Antigravity から下へ矢印が2本出て、「アプリと IDE（見ながら進める）」と「CLI（agy）（自動で呼び出す）」につながる。" width="640" height="250" loading="lazy" decoding="async" />
  <figcaption>▲ 下向きの矢印は、同じ窓口の中の「使い方の違い」</figcaption>
</figure>

Antigravity には入口がいくつもあります。デスクトップアプリ、スマートフォンアプリ、Web。プログラムを書くための作業机にあたる IDE（統合開発環境）。そして、文字だけの画面から命令を打って使う CLI です。CLI の命令の名前は `agy` です。どの入口から入っても、同じアカウントで、同じ助手につながります。

デスクトップアプリには、画面の構成が2つ用意されています。開発向けの「Software Engineering」と、プログラムの操作を隠して文書やフォルダに集中する「Knowledge Work」です。個人のアカウントで選べます。後者が、開発以外の仕事に向けた画面です。使う助手、モデル、権限はどちらも同じです。

以前からあった Gemini CLI（`gemini` という命令）を使っていた方もいると思います。こちらは残っていますが、無料の個人利用と Google AI Pro・Ultra での利用は、2026年6月18日に Antigravity CLI へ移りました。Gemini CLI は企業向けの契約用とされています。

## 道具の置き場所は3つ。届く先が違う

AIに仕事を任せるとき、助手は道具を使います。ここでいう道具は、あらかじめ書いておく決まり（約束ごとのメモ）や、スキルです。スキルは、仕事の手順を書いたレシピカードのようなものです。

道具の置き場所は3つあります。置いた場所によって、届く先が決まります。

| 置き場所 | 例え | 入っているもの | 届く先 |
|---|---|---|---|
| 手元のパソコン | 机の引き出し | 自分用の決まり、設定、個人のスキル | 手元で動かすときだけ |
| アカウント | 専用ロッカー | 履歴、クラウド用に登録したスキル、接続した GitHub や Google ドライブ | クラウド（手元には別に入れる） |
| リポジトリ | 案件ファイル | その仕事専用の決まりとスキル | 両方 |

リポジトリは、ひとつの仕事の書類一式を、直した履歴ごと入れておく保管庫です。案件ごとのファイルだと思ってください。Antigravity では、`AGENTS.md` や `GEMINI.md` という名前のメモをこの中に置くと、助手が毎回読んでから仕事を始めます。

<figure class="mockup mockup--wide">
  <img src="/images/ai-tips/zentaizo-gemini-3-okibasho.svg" alt="上の段に3つの箱。「手元のパソコン（机の引き出し）」「アカウント（専用ロッカー）」「リポジトリ（案件ファイル）」。下の段に2つの箱。「手元で動かす（ローカル）：3つの置き場所が届く」と「クラウドで動かす：引き出しは届かない」。引き出しからは手元だけに矢印が伸びる。ロッカーからはクラウドに実線の矢印、手元には破線の矢印が伸び、破線には「別に入れ直す」と添えてある。案件ファイルからは、手元とクラウドの両方に矢印が伸びる。" width="640" height="350" loading="lazy" decoding="async" />
  <figcaption>▲ 引き出しの道具は、クラウドには届かない</figcaption>
</figure>

図でいちばん見てほしいのは、右下の箱です。クラウドで動かす仕事には、机の引き出しの中身が届きません。公式の文書も、クラウドで使えるのは GitHub のリポジトリ、Google ドライブ、アップロードしたファイルなどで、手元だけにあるフォルダや道具は使えない、としています。

**手元でもクラウドでも使いたい決まりは、案件ファイル（リポジトリ）に入れておく。** 覚えておくのは、この一点で足ります。

## 仕事は「考える」と「道具を使う」の往復。設定は、お願いと仕組みの2種類

依頼を受け取ったAIは、まず考えて、次の一手を決めます。道具を使い、結果を見て、また考えます。この往復を必要なだけくり返してから、回答を返します。

<figure class="mockup mockup--wide">
  <img src="/images/ai-tips/zentaizo-gemini-4-nagare.svg" alt="左から右へ「依頼（目的と条件）」「考える（次の一手を決める）」「道具を使う（結果を見て戻る）」「回答（文章・ファイル）」の4つの箱が並ぶ。「考える」と「道具を使う」の間には、行きと帰りの2本の矢印がある。「考える」の下には「お願い（決まりとスキル）」の箱があり、上向きの矢印で「考える」に効いている。「道具を使う」の下には「仕組み（権限などの制限）」の箱があり、上向きの矢印で「道具を使う」に効いている。" width="640" height="290" loading="lazy" decoding="async" />
  <figcaption>▲ お願いは「考える」に、仕組みは「道具を使う」に効く</figcaption>
</figure>

この往復に効く設定は、2種類に分かれます。

ひとつは「お願い」です。前の章に出てきた決まりのメモとスキルが、これにあたります。AIが読んで、従おうとするものです。事務所でいえば、壁の貼り紙です。貼り紙は読んでもらえますが、守られるかどうかは読んだ側しだいです。

もうひとつは「仕組み」です。こちらは、道具を使う瞬間に、機械が止めます。事務所でいえば、鍵のかかった戸棚です。Antigravity には、次の仕組みがあります。

| 仕組み | 役割 |
|---|---|
| 権限のプリセット | どこまで確認なしで進めるかの大枠。「Request Review」（確認を求める）、「Auto」（安全な操作は進め、危ない操作は確認）、「Turbo」（確認なしで進む。サンドボックスも切れる）の3段階 |
| 拒否・確認・許可のルール | 個別の操作を振り分ける。拒否が最も強く、Turbo でも拒否は効く |
| サンドボックス | 命令が届く範囲を、パソコン側の機能で囲う砂場。既定で有効。鍵や合言葉の入った機密のファイル、許可していない接続先は遮断される |
| フォルダの信頼 | 知らないリポジトリを開いたとき、信頼するまで、その中の「実行されるもの」を止める |

<div class="callout">
  <span class="callout__label">🔑 止めたいことは、仕組みの側に</span>
  <p>「これだけはしてほしくない」ことを貼り紙に書いても、それはお願いです。確実に止めたい操作は、拒否のルールのような仕組みの側に置きます。Antigravity には Claude の設定を取り込む機能がありますが、権限などの歯止めの設定は取り込まれない、と公式に書かれています。乗り換えるときは、歯止めだけ入れ直しが要ります。</p>
</div>

## 迷ったら、手元の資料が関わるかどうかで決める

どの窓口で、どこで動かすか。迷ったときは、上から順に二つだけ確かめます。

<figure class="mockup mockup--wide">
  <img src="/images/ai-tips/zentaizo-gemini-5-tsukaiwake.svg" alt="上から下へ進む判断の図。最初の問いは「手元のファイルや歯止めが関わる（外に出したくない資料など）」。「はい」なら右の「Antigravity（手元のパソコンで動かす）」へ。「いいえ」なら下の問い「開発や自動化である（プログラム・定期的な作業など）」へ進む。「はい」なら右の「Antigravity（クラウドでも可）」へ。「いいえ」ならいちばん下の「Gemini アプリ（相談・資料作り）」に着く。" width="640" height="350" loading="lazy" decoding="async" />
  <figcaption>▲ 上から順に、二つだけ確かめる</figcaption>
</figure>

Antigravity には、離れた場所から動かす方法があり、名前が似ています。公式の文書は、「どこで入力するか」と「どこで作業させるか」の2つで見分けるよう案内しています。

| 場面 | 向く場所 | 理由 |
|---|---|---|
| 手元のファイルや道具を使う作業 | 手元（ローカル） | 手元の決まり、権限、サンドボックスが効く |
| 手元で動かしつつ、外から様子を見る | Remote Control | 作業は手元のパソコンのまま。スマートフォンやブラウザから操作する。パソコンは起こしておく |
| パソコンを閉じても続けたい、長い作業 | Remote Agents | Google のクラウドで動く。手元だけにある道具は使えない |
| 相談、調べもの、資料作り | Gemini アプリ | Web とスマートフォンでは、クラウドで動く |

ひとつ、誤解しやすい点があります。**アプリや CLI で使うかぎり、手元で動かしていても、AIに読ませた内容は、手元の外のサーバーへ出ていきます。** 送り先はふつう Google です。手元に残るのは作業場と道具であって、頭脳ではありません。頭脳がふつう手元にはない点は、Claude も ChatGPT も同じです。

福祉の職場では、ここがいちばん気になるところだと思います。利用者さんの名前や健康のことが書かれた書類を読ませてよいかどうかは、AIの設定より先に、職場の決まりで決まります。先にそちらを確かめてください。

## これからの動き。開発向けの製品が Antigravity に集まっている

2026年の動きを、日付の順に並べます。

1. 6月18日　Gemini CLI の個人向けの提供（無料、Google AI Pro・Ultra）が、Antigravity CLI に移りました。
2. 11月9日　Antigravity に、知識労働向けの画面構成（Knowledge Work）が加わりました（公式ブログの日付）。
3. 12月14日・15日　Gemini アプリ側で、Gemini エージェントと、デスクトップでの作業機能が告知されました。
4. 12月21日　Antigravity の Android・iOS アプリが公開されました（公式ブログの日付）。
5. 12月31日　クラウドで動く開発エージェント「Jules」が終了する予定です。11月11日から読み取り専用になっており、Antigravity への移行が案内されています。

公式のロードマップ（今後の予定表）は、見つかっていません。ただ、最近の発表を並べると、開発向けの製品を Antigravity にまとめ、開発以外の仕事にも広げていく方向が読み取れます。これは私の推測です。

Gemini のデスクトップアプリも、手元のフォルダをつないだり、パソコンを操作したりする機能を持ち始めました。「Gemini アプリはクラウドだけ」とは言えなくなってきています。2つの窓口の境目は、これからも動くと見ています。

## 覚えておくのは三つ。名前が違っても、骨格は同じ

Google の話をしてきましたが、この骨格は Claude にも ChatGPT にもあります。名前が違うだけで、役割は対応しています。

<div style="overflow-x: auto;">
<div style="min-width: 600px;">

| 役割 | Claude | ChatGPT・Codex | Google |
|---|---|---|---|
| 会員証 | claude.ai のアカウント | ChatGPT のアカウント | Google アカウント |
| 相談・資料作りの窓口 | Claude 本体 | ChatGPT | Gemini アプリ |
| 開発・自動化の窓口 | Claude Code | Codex | Antigravity |
| クラウドでの実行 | クラウドのセッション | Codex Cloud | Remote Agents |
| 常に読ませる決まり | CLAUDE.md | AGENTS.md | GEMINI.md、AGENTS.md |
| 機械的な歯止め | 権限、フック | サンドボックス、承認、ルール、フック | 権限のプリセットとルール、サンドボックス、フォルダの信頼、フック |
| 頭脳 | Fable、Opus、Sonnet、Haiku | Astra、Sol、Terra、Luna | Carbon、Neon、Helium、Hydrogen |

</div>
</div>

<small>※ 画面の幅が狭いときは、表を横に送ると、右の列まで見られます。</small>

<a href="/ai-tips/2026-12-27-zentaizo-claude/">Claude の全体像</a>と、<a href="/ai-tips/2026-12-27-zentaizo-chatgpt/">ChatGPT・Codex の全体像</a>は、同じ事務所のたとえで別の回に書いています。

表の「フック」は、道具を使う前後に、自分で用意した点検を差し込む仕組みです。ただし Antigravity では、自分で入れたフックが失敗したり時間切れになったりすると、止めずに通す作りです。3社を並べたのは、どれが優れているかを比べるためではありません。ひとつ分かれば、ほかの二つも同じ地図で読める、ということを見てもらうためです。

覚えておくことは、三つに絞れます。

1. Google の窓口は2つです。相談や資料作りは Gemini アプリ、開発や自動化は Antigravity。会員証は共通です。
2. 道具は、置き場所で届く先が変わります。手元の引き出しの中身は、クラウドには届きません。
3. 設定には、お願いと仕組みがあります。確実に止めたいことは、仕組みの側に置きます。

今日ためすなら、会員証の確認からです。いま Gemini に入っているアカウントが、個人のものか、職場で配られたものかを確かめてください。どちらの会員証かが分かれば、この記事の表のどの行が自分に当てはまるかが決まります。

### 確認した公式ページ

いずれも 2026年12月27日に確認しました。

- [Antigravity：使う面の選び方](https://antigravity.google/docs/learn/choosing-a-surface)
- [Antigravity：離れた場所で動かす方法](https://antigravity.google/docs/learn/working-remotely)
- [Antigravity：決まり・スキルの置き場所](https://antigravity.google/docs/customization-discovery)
- [Antigravity：権限](https://antigravity.google/docs/permissions)
- [Antigravity：モデルの選び方](https://antigravity.google/docs/models)
- [Antigravity：プランと利用枠](https://antigravity.google/docs/plans)
- [Antigravity：Gemini CLI からの移行](https://antigravity.google/docs/cli/gcli-migration)
- [Gemini CLI の公式リポジトリの説明（個人向けの提供が移った日付）](https://github.com/google-gemini/gemini-cli)
- [Antigravity：Jules からの移行](https://antigravity.google/docs/migration/jules)
- [Gemini アプリのリリースノート](https://gemini.google/release-notes/)
- [Google AI のプラン（日本向けの価格）](https://gemini.google/subscriptions/)
