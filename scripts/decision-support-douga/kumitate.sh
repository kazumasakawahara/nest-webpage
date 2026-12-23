#!/bin/sh
# 使い方: sh kumitate.sh <koma.mjs の出力フォルダ> <wav のフォルダ> <出力.mp4>
# コマと語りを合わせて mp4 にする（語りは timeline.json の時刻に置く）
set -e
D=$1; W=$2; O=$3
ARGS=$(python3 - "$D" "$W" <<'P'
import json,sys
tl=json.load(open(sys.argv[1]+'/timeline.json')); ins=''; f=''; n=len(tl['chunks'])
for i,c in enumerate(tl['chunks']):
    ins+=f" -i {sys.argv[2]}/{i:03d}.wav"; f+=f"[{i+1}:a]adelay={int(c['start']*1000)}:all=1[a{i}];"
f+=''.join(f'[a{i}]' for i in range(n))+f"amix=inputs={n}:normalize=0,apad=whole_dur={tl['end']:.2f},loudnorm=I=-17:TP=-1.5[a]"
print(ins+' -filter_complex "'+f+'"')
P
)
eval ffmpeg -v error -y -framerate 24 -i "$D/f/%05d.jpg" $ARGS -map 0:v -map '"[a]"' -c:v libx264 -preset medium -crf 26 -pix_fmt yuv420p -c:a aac -b:a 96k -ar 44100 -movflags +faststart -shortest "$O"
