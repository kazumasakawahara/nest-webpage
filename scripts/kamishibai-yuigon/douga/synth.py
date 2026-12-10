import json,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from misaki import ja
VOICE=sys.argv[1]; SPEED=float(sys.argv[2]); OUT=sys.argv[3]
import os; os.makedirs(OUT,exist_ok=True)
k=Kokoro("/tmp/tts/m/kokoro-v1.0.onnx","/tmp/tts/m/voices-v1.0.bin"); g=ja.JAG2P()
ch=json.load(open('chunks.json'))
for i,c in enumerate(ch):
    t=c['tts']
    if not re.search(r'[ぁ-んァ-ヶ一-龥]',t):
        a=np.zeros(int(24000*1.4),dtype=np.float32); sr=24000
    else:
        r=g(t); ph=r if isinstance(r,str) else r[0]
        a,sr=k.create(ph,voice=VOICE,speed=SPEED,is_phonemes=True)
    sf.write(f"{OUT}/{i:03d}.wav",a,sr)
    c['dur']=len(a)/sr
json.dump(ch,open(f'{OUT}/chunks.json','w'),ensure_ascii=False,indent=1)
print(sum(c['dur'] for c in ch), max(c['dur'] for c in ch))
