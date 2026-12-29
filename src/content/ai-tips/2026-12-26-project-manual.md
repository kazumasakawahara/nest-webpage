---
title: AIの事務所の作り方 ― Claude Code「プロジェクト」画面つきマニュアル
date: 2026-12-26
summary: Claude の「プロジェクト」を、作るところから、仕事の頼み方、進み具合の見方、設定、片づけ方まで、画面の画像つきで順に説明します。手元に置いて、必要な章だけ開いて使うためのページです。2026年12月時点の内容で、公式の説明ページと照らし合わせてあります。
draft: false
kind: practice
titleLines: ["AIの事務所の作り方", "Claude Code|「プロジェクト」|画面つきマニュアル"]
---

Claude の「プロジェクト」は、1つの会話で仕事を頼むと、Claude が作業をいくつかの「スレッド」に分けて、同時に進めてくれる機能です。何がうれしいのかは、[毎回の「はじめまして」が、いらなくなる](/ai-tips/2026-12-26-project-jimusho/)に書きました。このページは、その使い方を画面の順に並べたマニュアルです。はじめに、毎月のお便りづくりを例に、作るところから直してもらうところまでを通します。

<div class="callout">
  <span class="callout__label">🧭 読む前に</span>
  <p>2026年12月時点の公開ベータ版の内容です。画面は英語のままで、名前や並びは今後変わることがあります。Claude の例で説明します。画面は私の Mac で撮ったので「Mac」と書いていますが、公式の説明では「自分のコンピュータ」とされています。</p>
</div>

このページの要点を、7分ほどの動画にしました。分からないところは、動画を止めて、何度でも見返しながら進めてください。

<figure class="mockup mockup--full">
  <video controls preload="metadata" playsinline width="1920" height="1080" poster="/videos/ai-tips/project-kaisetsu-poster.jpg">
    <source src="/videos/ai-tips/project-kaisetsu.mp4" type="video/mp4" />
    <span data-pagefind-ignore>お使いのブラウザは動画の再生に対応していません。</span>
  </video>
  <figcaption>▲ 動画「AIの事務所の作り方」（約7分・字幕つき。語りの声は AI の音声です）</figcaption>
</figure>

## 1つの会話から、仕事が分かれて進む

プロジェクトは、1つの会話と、そこから生まれる複数のスレッドでできています。話しかける相手は会話の中の Claude で、実際の作業はスレッドが進めます。

<figure class="mockup mockup--full">
  <img src="/images/ai-tips/project-manual-00-zentai.webp" alt="プロジェクトの全体図。左に「あなた（依頼・確認）」、中央に「プロジェクトの会話（Claude が調整役になり、その場で答えるか、スレッドに任せるかを決める）」、右に「スレッド（クラウド）」が2つと「スレッド（自分の Mac）」が1つ並ぶ。下に「共通の前提（指示・メモリ・ファイル・リポジトリ・クラウド環境）」があり、会話とスレッドにつながっている。" width="1344" height="708" loading="lazy" decoding="async" />
  <figcaption>▲ 頼む窓口は1つ、作業はスレッドが並行して進める</figcaption>
</figure>

クラウドのスレッドは、共通の前提をすべて読み込んでから始まります。Mac で動くスレッドが読むのは指示だけで、メモリのファイルは読み込まれません。

| 向いている仕事 | 別の方法がよい仕事 |
| --- | --- |
| 目標があり、作業が次々に出てくる | 1回で終わる作業（通常のセッション） |
| 資料の束を置き、何度も質問する | すべての作業に Mac が必要（ローカルのセッション） |
| 複数の作業を同時に進めたい | 決まった作業の定期実行だけ（スケジュールタスク） |

## 始める前の準備

確かめるのは、プランと、画面に Projects が出ているかの2つです。お便りや会議の資料、調べものといった文書の仕事なら、ほかに用意するものはありません。

| 確認すること | 内容 |
| --- | --- |
| プラン | Pro、Max、Ultra、Team、Enterprise（Lite 席を除く）。Pro・Max・Ultra は段階的に公開中。Team と Enterprise は、組織の管理者（Owner）がオンにしてから使える |
| 使える場所 | デスクトップ版の Code タブ、claude.ai/code、スマートフォンのアプリ |
| 使えない場所 | ターミナル版、VS Code 拡張、JetBrains プラグイン |
| 共有 | できません。1つのプロジェクトは1人の利用者に属します |

<div class="callout">
  <span class="callout__label">🌱 GitHub は、なくて大丈夫です</span>
  <p>この先のページに「GitHub」や「リポジトリ」という言葉が出てきます。プログラムを書く人が、コードをしまっておく場所の名前です。<strong>知らなくても、プロジェクトは作れますし、仕事も頼めます。</strong>最初は GitHub なしで始めてみましょう。その言葉が出てくるところは、読み飛ばしても構いません。</p>
  <p>プログラムを扱うようになったら、そのときに足せます。必要なのは、github.com のリポジトリに書き込める権限と、Claude GitHub App を入れておくことです。</p>
</div>

<div class="callout">
  <span class="callout__label">📚 リポジトリは、もう一つの書棚です</span>
  <p>プロジェクトの作業は、主に Anthropic のサーバーの中の、区切られた作業場所で進みます。あなたのパソコンの中は、そこからは見えません。だから、読んでほしい資料は Context の棚に置きます。ファイルを1つずつでも、フォルダごとでも置けます。置かれるのは写しなので、パソコン側で直したら、置き直します。</p>
  <p>GitHub のリポジトリは、インターネットの上にある書棚です。中身を直すたびに、いつ、どこを変えたかが残ります。プロジェクトにつないでおくと、Claude は作業を始めるときにその書棚の中身を写して取り出し、直した分を、あなたが確かめてから取り込める形（プルリクエスト）で返せます。<strong>プログラムのように、何度も直しながら育てていくものに向いた置き場所です。</strong></p>
  <p>お便りや会議の資料のように、読んでもらって下書きを作る仕事なら、Context の棚で足ります。パソコンのフォルダを、写さずにその場で使わせる方法もあります。「Mac のフォルダで作業させる」の章に書きました。</p>
</div>

<figure class="mockup mockup--wide">
  <img src="/images/ai-tips/project-manual-repository.svg" alt="資料の置き場所を表した図。左に「あなたのパソコン」があり、資料のフォルダが入っている。右の大きな枠は「Anthropic のサーバーの中の作業場所」で、中に「Context の棚」と、机に向かうAIさん人形がいる。パソコンと作業場所のあいだには仕切りがあり、「パソコンの中は、作業場所からは見えません」と書いてある。パソコンのフォルダから Context の棚へ矢印がのび、「写しを置く（1つずつでも、フォルダごとでも）」とある。下には「GitHub のリポジトリ（インターネットの上にある書棚）」があり、「いつ、どこを変えたかが残る」というメモが付いている。リポジトリから作業場所へ上向きの矢印「作業を始めるときに、写して取り出す」、作業場所からリポジトリへ下向きの矢印「直した分を返す（プルリクエスト）」がある。左下の代表のマスコットが「確かめてから、取り込みます」と言っている。" width="640" height="540" loading="lazy" decoding="async" />
  <figcaption>▲ 資料の置き場所は2つ。Context の棚には写しを置き、リポジトリは直した記録が残る（イメージ図）</figcaption>
</figure>

リポジトリは、[AIさんの全体像](/ai-tips/2026-12-27-zentaizo-soron/)で「案件ファイル」と呼び、リュックサックの絵にしたものと同じです。

サイドバーに **Projects** が見当たらないときは、**More** メニューの中を確かめてください。

従来のプロジェクト（チャットと資料をまとめる機能）は「classic project」と呼ばれ、スレッドを持たない別の機能です。

## まず通しでやってみる ― 毎月のお便りを例に

画面ごとの説明に入る前に、仕事を1つ、最初から最後まで通します。題材は、事業所が家族に配る毎月のお便りです。説明のために作った例で、実際のお便りではありません。GitHub は使いません。文面は、ご自分の職場に合わせて書き換えてください。

<div class="callout">
  <span class="callout__label">🧭 名前は書かない</span>
  <p>利用者さんや職員の名前、健康のことは、指示にも資料にも依頼文にも入れません。「利用者さん」「職員」と書けば、下書きには足ります。名前は、できあがった下書きを印刷する前に、ご自分の手で入れます。</p>
</div>

### 1. プロジェクトを作る

サイドバーの **Code** から **Projects** を開き、**New project** を押します。**Name** に「毎月のお便り」と入れ、**Create project** を押します。ほかの欄は空けたままで進めます。

### 2. 約束を書く

歯車から **Project settings** を開き、**General** の **Project instructions** に、毎回守ってほしいことを貼ります。

```text
このプロジェクトは、事業所が家族に配る毎月のお便りを作る。

・読むのは利用者さんの家族。高齢の方が多いので、やさしい言葉で、一文を短く書く。
・むずかしい言葉、カタカナ語、行事の日付の書き忘れを避ける。
・利用者さんと職員の名前、健康のことは書かない。
・分量は A4 で1枚。見出しは3つまで。
・材料にないことは書き足さない。足りないことがあれば、何が足りないかを聞く。
・できあがったら下書きとして見せる。印刷と配布は私がする。
```

### 3. 資料を置く

**Context** タブの <strong>+</strong> から、先月のお便りと、来月の行事予定表を追加します。先月のお便りは、調子と分量の見本になります。名前の入ったものは、名前を消してから置きます。

### 4. 頼む

中央の会話欄に、ふつうの言葉で書きます。

```text
来月のお便りの下書きを作ってください。行事は Context の予定表のとおりです。
今月のできごとは、次の3つです。
・畑でさつまいもを掘った
・避難訓練をした
・新しい作業としてシール貼りを始めた
```

送ったら、席を立って構いません。

### 5. 進み具合を見る

戻ったら、**Overview** の **Waiting on you** を見ます。ここにスレッドが並んでいれば、Claude が何かを聞いて待っています。スレッドを開き、その中で答えます。**Idle** に並んでいれば作業は終わっているので、開いて下書きを読みます。

### 6. 直してもらう

気になるところは、そのスレッドの入力欄に書きます。

```text
避難訓練の段落を、半分の長さにしてください。
最後に、来月の行事の持ち物を一言足してください。
```

次の月からも同じにしてほしい直しは、プロジェクトの会話でこう頼みます。

```text
お便りの最後には、毎回、行事の持ち物を書いてください。
この点をプロジェクトのメモリに残してください。
```

来月は、予定表を入れ替えて、4 の依頼文を書き換えるだけです。約束と見本は、置いたものがそのまま使われます。

ここから先は、画面ごとの説明です。通しでやってみて分からなくなったところの章を開いてください。

## プロジェクトを作る

入力が必要なのは名前だけです。目標や資料は後から足せます。

### 1. 作成画面を開く

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-01-list.webp" alt="Projects の一覧画面。左のサイドバーの上にチャットと Code の切り替え（①）、その下に Projects（②）がある。右上に New project のボタン（③）がある。プロジェクトの名前は灰色の線で隠してある。" width="1600" height="741" loading="lazy" decoding="async" />
  <figcaption>▲ プロジェクト一覧の画面（名前は隠しています）</figcaption>
</figure>

1. サイドバー上部の切り替えで **Code** を選びます（①）。
2. **Projects** を選びます（②）。
3. **New project** を押します（③）。右の矢印からは、最近使ったリポジトリを選んで始められます。

### 2. 項目を入力する

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-02-new.webp" alt="New project の入力画面。上から Name（①）、What do you want to work on?（②）、Context（③）の欄があり、右下に Create project のボタン（④）がある。右側は Context の「＋」を押したところで、Add repository、Add chats、Upload files、Upload folder、Add a Google Drive folder、Add artifact が並んでいる。" width="1600" height="857" loading="lazy" decoding="async" />
  <figcaption>▲ New project の入力画面（左）と、Context に足せるもの（右）</figcaption>
</figure>

1. **Name**（①）：一覧に表示される名前です。
2. **What do you want to work on?**（②・任意）：プロジェクトの目標を1行で書きます。
3. **Context**（③・任意）：<strong>+</strong> からリポジトリ、チャット、ファイル、フォルダ、Google Drive のフォルダ、アーティファクトを追加します。
4. **Create project**（④）を押します。

**Project coordinator** という切り替えが表示された場合は、オンのままにします。オフにすると従来型のプロジェクトになります。

**Add chats** でチャットを加える前に、「既存のチャットやセッションを移す」の章を読んでください。チャットをプロジェクトへ移すと、元のチャットはアーカイブされ、元には戻せません。Add chats が同じ扱いになるのかは、公式の説明ページに記載がなく、確かめられていません（未確認）。

初めてのプロジェクトでは、作成直後に Claude が自分から動き、初期設定の提案（**Setup recommendations**）を出すことがあります。不要な項目をオフにして **Update setup** を押すか、無視して依頼を始めてもかまいません。この動作も使用量に含まれます。

## 仕事を頼み、結果を受け取る

依頼は中央の会話欄に書きます。スレッドに分けるかどうかは Claude が判断します。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-03-main.webp" alt="プロジェクトを開いた画面。左のサイドバーにプロジェクト名（①）、中央にプロジェクトの会話（②）、その下の入力欄の「＋」（③）を押すと Add files or photos、Slash commands、Work locally が出る。右に Threads と Context のタブがある Overview（④）、中央上の右端に歯車（⑤）がある。会話の中身とスレッドの名前は灰色の線で隠してある。" width="1600" height="1056" loading="lazy" decoding="async" />
  <figcaption>▲ プロジェクトの画面全体（会話の中身は隠しています）</figcaption>
</figure>

- ①サイドバーのプロジェクト名：クリックで開き、右の「…」でメニューを出します。
- ②プロジェクトの会話：依頼、質問、スレッドからの報告が並びます。
- ③入力欄の <strong>+</strong>：ファイルの添付や、Mac での作業の指定をします。
- ④Overview：スレッドと資料を確認する欄です。
- ⑤歯車：**Project settings** を開きます。

### 最初の依頼の進め方

1. プロジェクトの指示を書きます。
2. 小さな仕事を1つだけ頼みます。
3. できあがったスレッドを開き、思い違いがないか確かめます。
4. 問題がなければ、まとめて頼みます。

### そのまま使える頼み方

| したいこと | 書き方の例 |
| --- | --- |
| 勝手に始めないでほしい | スレッドは案を出して、私の了承を待ってから始めてください |
| 同時に動く数を減らしたい | スレッドは同時に2つまでにしてください |
| その場で答えてほしい | スレッドを作らず、ここで答えてください |
| 報告を減らしたい | 終わったときと、止まったときだけ報告してください |
| 状況を知りたい | すべてのスレッドの状況を教えてください |
| 今後も守ってほしい | この点をプロジェクトのメモリに残してください |
| 定期的に実行したい | 毎週月曜の朝に、この確認を実行してください |

同時に動かす数などの頼みごとは、Claude が守る方針であって、強制的な上限ではありません。

## Overview で進み具合を見る

席を外して戻ったら、まず **Waiting on you** を見ます。返事や許可を待って止まっているスレッドがここに並びます。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-04-overview.webp" alt="Overview の画面を2つ並べたもの。左はスレッドの一覧で、上に Threads（①）と Context（②）のタブ、その右に「＋」（③）がある。一覧は Ready for review（④）、Idle（⑤）、Resolved（⑥）の見出しごとに分かれている。右はスレッドを1つ開いた画面で、左上に戻る矢印（⑦）、右上に「…」（⑧）、下に Reply in thread の入力欄（⑨）がある。スレッドの名前と中身は灰色の線で隠してある。" width="1600" height="1477" loading="lazy" decoding="async" />
  <figcaption>▲ Overview の一覧（左）と、スレッドを開いた画面（右）</figcaption>
</figure>

- ①**Threads**：スレッドを状態ごとに表示します。
- ②**Context**：追加した資料と、スレッドが作ったファイルを表示します。
- ③<strong>+</strong>：**Scheduled tasks**（定期実行）などの表示を加えます。
- ④⑤⑥状態ごとの見出しと件数です。
- ⑦戻る矢印：スレッドの一覧に戻ります。
- ⑧「…」：完了扱いにするなど、スレッドの操作をします。
- ⑨スレッドの入力欄：そのスレッドに直接指示します。

| 表示 | 意味 | すること |
| --- | --- | --- |
| Ready for review | プルリクエストが確認待ち | 内容を確認する |
| Waiting on you | 返事・許可待ち、または失敗 | スレッドを開いて答える |
| Working | 作業中 | 待つ |
| Landing | プルリクエストが取り込み待ち | 待つ |
| Idle | 作業が終わり、待ちもない | 結果を読む |
| Resolved | 完了扱い。1週間動きがないと自動でここに入る | 必要ならメニューから再開する |

許可を求める確認には、 **そのスレッドの中で**答えます。プロジェクトの会話で「進めて」と書いても、スレッドは待ったままです。

Overview を閉じた場合は、右上のパネルのボタンで開き直せます。

## 指示・メモリ・ファイルを整える

毎回守らせたい決まりは「指示」、途中で決まったことは「メモリ」、読ませたい資料は「Context」に置きます。

| 置き場所 | 入れるもの | 場所 |
| --- | --- | --- |
| Project instructions | 目的、進め方、確認の方法、先に了承が必要なこと | Project settings › General |
| Initial goal | プロジェクトの目標 | Project settings › Memory |
| Auto memory | 決定事項や注意点。Claude が書きためる | Project settings › Memory |
| ファイル・フォルダ | 読ませる資料 | Context タブ |
| リポジトリ | すべてのクラウドのスレッドで使うコード | Project settings › Environment |

### 指示の書き方の例

```text
このプロジェクトは、研修資料の作成と更新を扱う。

・資料は Context のファイルを根拠にする。
・根拠が見つからないときは、推測で補わず、何が足りないかを書いて止まる。
・完成の前に、数字と日付を元の資料と照合する。
・外部への送信と公開は、必ず先に了承を得る。
```

指示の変更が反映されるのは、新しく始まるスレッドからです。動いているスレッドには、そのスレッドの中で直接伝えます。

### ファイルの追加

**Context** タブの <strong>+</strong>（①）から追加します。②は指示の内容、③は Mac のフォルダとのつながりです。

<figure class="mockup mockup--wide mockup--shot">
  <img src="/images/ai-tips/project-manual-05-context.webp" alt="Context タブの画面。右上に「＋」（①）、その下に Instructions の枠（②）、Pinned の欄、ファイルの一覧があり、一覧には Linked folder（③）と Folder が並んでいる。指示の中身とフォルダの名前は灰色の線で隠してある。" width="1600" height="1051" loading="lazy" decoding="async" />
  <figcaption>▲ Context タブ（フォルダの名前は隠しています）</figcaption>
</figure>

- 一度に追加できるのは1,000ファイル・合計2GBまで、1ファイルは480MBまでです。
- アップロードしたフォルダと Google Drive のフォルダは、合わせて10個までです。
- アップロードしたファイルはコピーです。Mac 側で直した場合は、もう一度アップロードして **Replace** を選びます。

### メモリの確認

①は目標、②は Claude が書いたメモの一覧です。③に「この記録を消して」と書けば、内容を直せます。**MEMORY.md** は、クラウドのスレッドが始まるたびに読まれます。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-06-memory.webp" alt="Project settings の Memory の画面。上に Initial goal（①）の入力欄、その下に Auto memory（②）があり、Read every thread の見出しの下に MEMORY.md が1行ある。いちばん下に Tell Claude what to change or remove と書かれた入力欄（③）がある。目標の中身は灰色の線で隠してある。" width="1600" height="1335" loading="lazy" decoding="async" />
  <figcaption>▲ Project settings の Memory（目標の中身は隠しています）</figcaption>
</figure>

## Mac のフォルダで作業させる

通常のスレッドはクラウドで動き、Mac の中は見えません。Mac にしかないファイルやアプリが必要な仕事だけ、Mac で動かします。

1. デスクトップ版の設定で、**Remote Control** を **Continue and start new sessions** か **Only start new sessions** にします。
2. 同じ設定の **Folders** に、使わせるフォルダを加えます。
3. プロジェクトの入力欄の <strong>+</strong> から **Work in a local folder** を選び（画像の①。ブラウザでは **Work locally** と表示されます）、依頼を書きます。
4. 許可を求める画面が出たら、フォルダを確認して **Allow once** を押します。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-07-plus.webp" alt="入力欄の「＋」を押して出るメニュー。Add files or photos、Slash commands、Work locally（①）が並んでいる。" width="1600" height="350" loading="lazy" decoding="async" />
  <figcaption>▲ 入力欄の + メニュー（ブラウザでの表示）</figcaption>
</figure>

確認なしで使えるフォルダは、**Project settings › Environment** の **Folders Claude can use without asking** で確認できます（「設定と使用量」の章の Environment の画像、④）。

<div class="callout">
  <span class="callout__label">⚠️ 許可するフォルダは狭く</span>
  <p>この一覧のフォルダでは、Claude が確認なしにコマンドの実行やファイルの編集をすることがあります。個人情報を含むフォルダや、「書類」「ダウンロード」のような広いフォルダは、必要なときだけ許可するのが安全です。</p>
</div>

- Mac がスリープすると、スレッドも止まります。アプリを終了した場合も同じです。
- 2つのスレッドが同じフォルダを同時に使うと、互いの変更を上書きすることがあります。
- スレッド上部のノートパソコンの印から、接続の確認と切断ができます。

## 既存のチャットやセッションを移す

チャットやセッションの「…」メニューから **Move to project** を選び、移す先を決めます。見当たらない場合は **Move** の中を確認します。Enterprise プランでは使えません。

<div class="callout">
  <span class="callout__label">⚠️ 移す前に</span>
  <p>移したものは、プロジェクトの外や別のプロジェクトへは動かせません。必要なファイルは、移す前に手元へ保存してください。</p>
</div>

| 移すもの | 移る内容 | 元のもの |
| --- | --- | --- |
| チャット | メッセージとファイル | アーカイブされ、早ければ14日後に自動で削除。止められない |
| クラウドのセッション | メッセージと添付ファイル。Claude が作ったファイルは移らない | アーカイブされ、早ければ14日後に自動で削除。残すには14日以内にアーカイブを解除する |
| Mac のセッション | メッセージなど。フォルダ内のコードやテキスト、コマンドの実行結果は移らない | アーカイブされる（移せなかった部分があると、開いたまま残ることがある）。スレッドやプロジェクトを削除しても、元のセッションは消えない |

## 設定と使用量

設定は、プロジェクト上部の歯車から開きます。変更はその場で保存されます。

### General

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-08-general.webp" alt="Project settings の General の画面。上から Name and icon、Project instructions（①）、Models の Coordinator（②）と Threads（③）、Continue threads automatically when usage limits reset（④）、Let Claude access this project from elsewhere（⑤）、Let this project and other projects message each other（⑥）、Archive project が並んでいる。④⑤⑥のスイッチは3つともオンになっている。指示の中身は灰色の線で隠してある。" width="1600" height="1335" loading="lazy" decoding="async" />
  <figcaption>▲ Project settings の General（指示の中身は隠しています）</figcaption>
</figure>

| 番号 | 項目 | 内容 |
| --- | --- | --- |
| ① | Project instructions | すべての新しいスレッドに渡す指示。画面の上限表示は32,768字（公式ページの記載は16,000字） |
| ② | Coordinator | プロジェクトの会話で使うモデル |
| ③ | Threads | 新しいスレッドのモデルと、考える深さ |
| ④ | Continue threads automatically… | 使用量の上限が戻ったら自動で再開する。最初はオン |
| ⑤ | Let Claude access this project from elsewhere | ほかのプロジェクトの Claude に、会話・スレッド・ファイル・指示を読ませる。スレッドの停止や名前の変更もできるようになる。最初はオフ（Claude Duet で許可した場合を除く） |
| ⑥ | Let this project and other projects message each other | プロジェクト同士の連絡を許す。最初はオン |

⑤と⑥は、Pro・Max・Ultra のプランで使える機能です。上の画像では⑤がオンになっています。作った直後の状態とは違うので、ご自分の画面で確かめてください。守秘が必要な案件のプロジェクトでは、⑤と⑥をオフにしておくと、ほかのプロジェクトとの行き来を防げます。

### Notifications

プロジェクトごとに通知を選べます。**Threads** を **When they need you** にすると、対応が必要なときだけ届きます。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-09-notify.webp" alt="Project settings の Notifications の画面。Notify me about this project と Coordinator のスイッチがオンで、Threads は When they need you が選ばれている。" width="1600" height="420" loading="lazy" decoding="async" />
  <figcaption>▲ Project settings の Notifications</figcaption>
</figure>

### Environment

①はクラウドの作業環境、②は全スレッドで使うリポジトリ、③は Mac での作業の可否、④は確認なしで使えるフォルダです。①の通信範囲を変えると、同じ環境を使うほかのプロジェクトにも影響します。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-10-env.webp" alt="Project settings の Environment の画面。上から Cloud environment（①）と Network access、Repositories in every thread（②）、Your computer（③）、Folders Claude can use without asking（④）が並んでいる。リポジトリとフォルダの名前は灰色の線で隠してある。" width="1600" height="988" loading="lazy" decoding="async" />
  <figcaption>▲ Project settings の Environment（リポジトリとフォルダの名前は隠しています）</figcaption>
</figure>

### Usage

①は成果の件数、②は使ったトークンの合計、③は定期実行、④はスレッドごとの内訳です。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-11-usage.webp" alt="Project settings の Usage の画面。上から Activity（①）、Tokens（②）、Recurring（③）、Threads（④）が並んでいる。件数、トークンの数、定期実行とスレッドの名前はすべて灰色の線で隠してある。" width="1600" height="1335" loading="lazy" decoding="async" />
  <figcaption>▲ Project settings の Usage（数字と名前は隠しています）</figcaption>
</figure>

プロジェクトは、通常のセッションより早く使用量の上限に達します。次の方法で抑えられます。

- 同時に動かすスレッドを減らすよう頼む。
- 軽い仕事では、General の **Threads** を小さいモデルか、浅い考え方に変える。
- 長く止まっていたスレッドは再利用せず、新しいスレッドで頼む。
- 不要になった定期実行を **Usage** の画面でオフにする。
- プルリクエストを見張っているスレッドは、確認が済んだら「見張りをやめて」と頼む。

## 一時停止・アーカイブ・削除

少し止めるなら一時停止、終わった仕事はアーカイブにします。削除は元に戻せません。

| 操作 | 場所 | どうなるか | 元に戻す |
| --- | --- | --- | --- |
| Pause | Project settings › Advanced | 会話とクラウドのスレッドが止まり、定期実行も動かない | **Resume** を押す |
| Archive | サイドバーの「…」メニュー、または General | 一覧から隠れ、クラウドのスレッドと定期実行が止まる | Projects の画面で開き、**Unarchive** を押す |
| Delete | サイドバーの「…」メニュー | スレッド、メモリ、ファイルがすべて消える。GitHub に出したブランチとプルリクエストは残る | できない |

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-12-menu.webp" alt="サイドバーのプロジェクト名の右にある「…」を押して出るメニュー。Unpin、Mark as unread、Rename、Reorder、Settings、Archive、Delete が並んでいる。" width="1600" height="499" loading="lazy" decoding="async" />
  <figcaption>▲ サイドバーの「…」メニュー</figcaption>
</figure>

一時停止やアーカイブをしても、Mac で動いているスレッドは続きます。ノートパソコンの印から **Disconnect** を選んで止めてください。

**Advanced** の画面には、①一時停止、②Claude の再起動、③判断が必要なときに選択肢を説明させる設定、④信頼した端末だけで開けるようにする設定があります。

<figure class="mockup mockup--full mockup--shot">
  <img src="/images/ai-tips/project-manual-13-advanced.webp" alt="Project settings の Advanced の画面。上から Pause project（①）、Restart Claude（②）、Explain the options when a decision is needed（③）、Require trusted devices（④）が並んでいる。" width="1600" height="704" loading="lazy" decoding="async" />
  <figcaption>▲ Project settings の Advanced</figcaption>
</figure>

## 困ったとき

| 症状 | 対処 |
| --- | --- |
| スレッドが動いていないように見える | スレッドを開く。許可待ちなら、その中で答える |
| Claude の返事が届かない | Project settings › Advanced の **Restart** を押す。スレッドには影響しない |
| 使用量の上限で止まった | 上限が戻ると自動で再開する。再開させたくなければ General の設定をオフにする |
| 思い違いのまま進んだスレッドが多い | 指示を直し、1つだけ試してから、新しいスレッドで頼み直す |
| メモリが保存されない | claude.ai の設定でメモリをオンにし、**Restart** の後に新しいスレッドを始める |
| Lost contact with your folder | Mac のスリープを解除し、アプリと Remote Control の設定を確認する |
| Claude is out of date on your device | デスクトップ版を更新し、もう一度頼む |
| リポジトリに接続できない | Claude GitHub App がそのリポジトリに入っているか確認する |
| Claude ran out of context on this turn | 自動で続かなければ、残りの作業を新しいスレッドで頼む |

## 今日ためすなら、名前だけ入れて1つ作る

Projects が画面に出ている方は、名前だけ入れてプロジェクトを1つ作り、小さな仕事を1つ頼んでみてください。終わったら、Overview でそのスレッドを開いて、どんな報告が返ってきたかを読みます。指示や資料を足すのは、そのあとで間に合います。

まだ画面に出ていない方も、指示に書く中身は先に用意できます。書き方は[毎回の「はじめまして」が、いらなくなる](/ai-tips/2026-12-26-project-jimusho/)の最後に書きました。

## 出典

- [Let Claude coordinate ongoing work with Projects](https://code.claude.com/docs/en/claude-projects)（Claude Code 公式ドキュメント、2026年12月26日閲覧）
- 画面の画像：2026年12月26日に claude.ai/code で撮影しました。デスクトップ版の Code タブとは、一部の表示が異なることがあります。会話の中身や名前は隠しています。
