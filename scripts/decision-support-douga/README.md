# 意思決定支援の概要動画を作る道具

/sudachi/decision-support/ の動画「『決める』を、本人の手に」（public/videos/decision-support/gaiyou.mp4）と、
その上の図解（public/images/decision-support/gaiyou-zukai*.webp）を作り直すときに使う。

- `daihon.json` 語りの台本。1区切りに `text`（字幕）と `tts`（読ませる文。読み間違えやすい語はかなで書く）。`scene` は場面、`cards` はその前に出す札（題・章）、`ma` は後ろの間（秒）
- `honpen.html` 全場面の絵と動き。`window.render(秒)` でその時刻の絵になる。場面は `SC`、特別な動きは `CUSTOM`
- `synth.py` 声を作る（Google の音声合成 gemini-3.8-flash-tts、声 Orus。鍵は環境変数 `GEMINI_API_KEY`）
- `koma.mjs` 語りの長さから時刻を決め、24コマ/秒で撮る
- `kumitate.sh` コマと語りを合わせて mp4 にする
- `zukai.mjs` 図解を作る

## 手順

```sh
cd /tmp/fonts && npm i @fontsource/zen-maru-gothic      # 丸ゴシックの字
python3 synth.py daihon.json /tmp/dv/hon                # 声（台本を直した区切りは、番号を後ろに付けて作り直す）
node koma.mjs /tmp/dv/hon/chunks.json /tmp/dv/h stills 62.7,160.1   # 先に何枚か見て確かめる
node koma.mjs /tmp/dv/hon/chunks.json /tmp/dv/h         # 全コマ（20分ほど。range 0-4500 のように分けて並べて撮れる）
sh kumitate.sh /tmp/dv/h /tmp/dv/hon gaiyou.mp4
node zukai.mjs /tmp/zukai.png
```

台本を直すと場面の時刻が変わる。ページの章のボタン（decision-support.astro の `data-t`）と、動画の長さの表記も直す。
声は作るたびに少し変わるので、作り直したら文字に起こして台本と見比べる。Cloudflare は1ファイル 25MB まで。

## 動画を入れ替えるとき（2か月に一度ほど）

1. 新しい動画は、前の動画を上書きせず、別の名前で置く（例 `public/videos/decision-support/gaiyou-2027-02.mp4` と、そのポスター）
2. `src/lib/decision-support-videos.ts` の配列のいちばん上に1つ足す。いちばん上がページの概要の欄に出て、前の動画は「研修会などで使える動画」の欄に残ってダウンロードできる
3. `honpen.html` と `daihon.json` は回ごとに写して使う（前の回の台本と絵は残しておく）
