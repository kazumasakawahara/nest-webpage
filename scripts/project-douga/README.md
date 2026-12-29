# 教えてAIさん「プロジェクト」の解説動画を作る道具

記事 `src/content/ai-tips/2026-12-26-project-manual.md`（AIの事務所の作り方）をもとにした、約7分の解説動画を作る。
作り方は意思決定支援の概要動画（`scripts/decision-support-douga/`）と同じ。

- `daihon.json` 語りの台本。1区切りに `text`（字幕）と `tts`（読ませる文。英語の画面の名前はカタカナで書く）。`scene` は場面、`cards` はその前に出す題・章、`ma` は後ろの間（秒）、`who` が「読み」の区切りは、画面に書く文面の読み上げ
- `honpen.html` 全場面の絵と動き。`window.render(秒)` でその時刻の絵になる。書き方は先頭のコメント。画面写真は `public/images/ai-tips/project-manual-*.webp` をそのまま使い、枠とラベルを重ねる
- `synth.py` 声を作る（Google の音声合成 gemini-3.8-flash-tts、声 Orus。鍵は環境変数 `GEMINI_API_KEY`）
- `koma.mjs` 語りの長さから時刻を決め、24コマ/秒で撮る
- `kumitate.sh` コマと語りを合わせて mp4 にする

## 手順

```sh
cd /tmp/fonts && npm i @fontsource/zen-maru-gothic      # 日本語の丸ゴシック（入れないと中国語の字形になる）
python3 synth.py daihon.json /tmp/pv/hon                # 声（直した区切りは、番号を後ろに付けて作り直す）
node koma.mjs /tmp/pv/hon/chunks.json /tmp/pv/h stills 62,160   # 先に何枚か見て確かめる
node koma.mjs /tmp/pv/hon/chunks.json /tmp/pv/h range 0-2500    # 全コマ。range で4つに分けて並べて撮ると数分
sh kumitate.sh /tmp/pv/h /tmp/pv/hon project-kaisetsu.mp4
```

できた動画は `public/videos/ai-tips/project-kaisetsu.mp4`（ポスターは題の画面）に置き、記事の冒頭の `<video>` から読む。Cloudflare は1ファイル 25MB まで。
リポジトリの Playwright とブラウザの版が合わないときは、`CHROME=/opt/pw-browsers/chromium_headless_shell` を付けて koma.mjs を動かす。

記事を直したら、台本と画面の文字も合わせて直す。画面写真を撮り直したら、`honpen.html` の枠（.ring）とラベル（.lab）の位置を写真に合わせる。
