# 使い方: python haifu.py <units.json> <public フォルダ> <出力フォルダ>
# 配布用の PowerPoint（絵16枚、ノートに台本）と、PDF のもとになる HTML を作る
import json, sys, os, html
from PIL import Image
from pptx import Presentation
from pptx.util import Emu
U, PUB, OUT = sys.argv[1:4]
units = json.load(open(U))
frames = {}
for u in units: frames.setdefault(u['frame'], dict(img=u['img'], lines=[]))['lines'].append(u)
prs = Presentation(); prs.slide_width = Emu(12192000); prs.slide_height = Emu(6858000)
page = []
for n in sorted(frames):
    f = frames[n]; jpg = f'{OUT}/k{n:02d}.jpg'
    Image.open(PUB + f['img']).convert('RGB').save(jpg, quality=88)
    s = prs.slides.add_slide(prs.slide_layouts[6]); s.shapes.add_picture(jpg, 0, 0, prs.slide_width, prs.slide_height)
    s.notes_slide.notes_text_frame.text = '\n'.join((u['who'] + ' ' if u['who'] else '') + u['text'] for u in f['lines'])
    ls = ''.join(f'<p class="{"say" if u["who"] else "nar"}">' + (f'<b>{html.escape(u["who"])}</b>' if u['who'] else '') + f'<span>{html.escape(u["text"])}</span></p>' for u in f['lines'])
    page.append(f'<section class="pic"><img src="file://{os.path.abspath(jpg)}"></section><section class="txt{" few" if len(ls) < 900 else ""}"><h2>{"表紙" if n == 0 else str(n) + "枚目"}の台本</h2>{ls}</section>')
    if n == 9:
        page.append('<section class="txt few"><h2>ここで一服</h2><p class="nar"><span>ここで、解説の動画「遺言書の作り方」（約9分）を映します。動画は、nest のホームページ（nponest.com）の同じ記事にあります。動画を使わないときは、記事の「ここで一服」にある文字の説明と表を読んでください。</span></p></section>')
prs.save(f'{OUT}/taikou-san-yuigonsho.pptx')
open(f'{OUT}/daihon.html', 'w').write('''<!doctype html><html lang="ja"><meta charset="utf-8"><style>
@font-face{font-family:Maru;font-weight:500;src:url(file:///tmp/fonts/node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-500-normal.woff2)}
@font-face{font-family:Maru;font-weight:700;src:url(file:///tmp/fonts/node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal.woff2)}
@page{size:A4 landscape;margin:0}
body{margin:0;font-family:Maru,sans-serif;color:#3b2a20}
section{width:297mm;height:209.5mm;page-break-after:always;box-sizing:border-box;overflow:hidden}
.pic{display:flex;align-items:center;justify-content:center;background:#f6efe2}
.pic img{width:277mm;border:2mm solid #9c6644;border-radius:2mm}
.txt{padding:11mm 16mm;columns:2;column-gap:12mm;font-size:14pt;line-height:1.6}
.txt.few{font-size:17pt}
h2{font-size:12pt;margin:0 0 3mm;color:#9c6644;column-span:all;border-bottom:.4mm solid #9c6644;padding-bottom:1.5mm}
p{margin:0 0 2.2mm;break-inside:avoid}
.nar{background:#f6efe2;padding:1.5mm 2.5mm;border-radius:1.5mm}
.say{display:flex;gap:2.5mm}.say b{flex:none;width:3.2em;color:#9c6644}
</style>''' + ''.join(page) + '</html>')
