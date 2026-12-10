# 紙芝居「太閤さん、遺言書を書く」の絵

寄稿 `src/content/post-parent/2026-12-10-taikou-san-yuigonsho.md` の絵（表紙と15枚）を作る道具。

- `chara.mjs` 登場人物（秀吉・三成・家康・秀次・信長・紙芝居のおじさん・拾）
- `frames.mjs` 1枚ごとの構図と、絵の中の文字
- `render.mjs` 1600x900 の PNG に書き出す（Playwright）
- `to-webp.mjs` WebP にして `public/images/post-parent/yuigon-kamishibai/` へ

絵の中の文字は Zen Maru Gothic・Yuji Syuku・Shippori Mincho B1、遺言書の手書きの字は Yuji Boku。リポジトリには入れていないので、
作り直すときは別のフォルダで `npm install @fontsource/zen-maru-gothic @fontsource/yuji-syuku @fontsource/shippori-mincho-b1 @fontsource/yuji-boku` してから

```bash
node render.mjs /tmp/kami-out <上のフォルダ>/node_modules/@fontsource
node to-webp.mjs /tmp/kami-out ../../public/images/post-parent/yuigon-kamishibai
```

## 通しの動画（douga/）

語りの区切り（chunks.json。tts＝読ませる文、text＝字幕）ごとに声と字幕つきのコマを作り、前半→解説の動画→後半の順につなぐ。

- `prep.py` 台本を区切り、読み間違えやすい語をカタカナやひらがなに直す
- `synth-gemini.py` Google の音声合成（gemini-3.8-flash-tts、声 Orus）で 1区切り1ファイルの声を作る。鍵は環境変数 `GEMINI_API_KEY`。1日に作れる数に上限（2026-12 時点で100回）があり、足りない分はまとめて頼む方式（batchGenerateContent）で作った
- `koma.mjs` 字幕つきのコマ（1280x720）
- `kumitate.py` 声の大きさをそろえて一本の動画にする
- `synth.py` 鍵がないときの試作用（Kokoro）
- `haifu.py` 配布用の PowerPoint と PDF

声は作るたびに少しずつ変わる。作り直したら、文字に起こして台本と見比べる。「拾（ヒロイ）」は聞き取りにくく出ることがあるので、耳でも確かめる。
