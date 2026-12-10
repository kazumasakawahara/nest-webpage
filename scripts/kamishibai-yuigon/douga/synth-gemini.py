# 使い方: GEMINI_API_KEY=… python synth-gemini.py <chunks.json> <出力フォルダ> [番号 …]
# 語りの一区切りごとに、Google の音声合成（gemini-3.8-flash-tts、声 Orus）で 000.wav… を作る。
# 紙芝居のおじさんが一人で全部の役を演じ分ける、という作り。番号を付けると、その区切りだけ作り直す。
import base64, io, json, os, re, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, soundfile as sf

MODEL, VOICE, SR = 'gemini-3.8-flash-tts', 'Orus', 24000
URL = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
KIHON = '日本語の紙芝居。聞き手は高齢の方なので、ゆっくり、はっきり、一語ずつ聞き取りやすく。'
STYLE = {
    '': '紙芝居のおじさんの語り。あたたかく、ゆっくり、聞き手に語りかける。',
    '遺言書': '紙芝居のおじさんが、書面をおごそかに、ゆっくり読み上げる。',
    '秀吉': '年をとった天下人、秀吉のせりふ。せっかちで人なつこい。わが子の心配で弱気になることもある。',
    '三成': 'きまじめで理屈っぽい家臣、三成のせりふ。淡々と、ていねいに。',
    '信長': 'あの世から現れた主君、信長のせりふ。低く、重々しく、ゆっくり。',
    '家康': '家康のせりふ。おだやかで、にこやか。腹の底は見せない。',
    '秀次': '気の弱い若者、秀次のせりふ。遠慮がちに。',
    '拾': '幼い子ども、拾のせりふ。あどけなく。',
    '信長・秀吉': '二人が声をそろえて、あきれたように言うせりふ。',
}
src, out = sys.argv[1], sys.argv[2]
only = {int(x) for x in sys.argv[3:]}
os.makedirs(out, exist_ok=True)
ch = json.load(open(src))

def make(i):
    c = ch[i]; path = f'{out}/{i:03d}.wav'
    if not re.search(r'[ぁ-んァ-ヶ一-龥]', c['tts']):      # 「、」だけの区切りは無音
        sf.write(path, np.zeros(int(SR * 1.4), dtype=np.float32), SR); return i, 'muon'
    if os.path.exists(path) and i not in only: return i, 'aru'
    body = json.dumps({
        'contents': [{'role': 'user', 'parts': [{'text': c['tts'], 'speech_metadata': {'style': KIHON + STYLE[c['who']]}}]}],
        'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'voice': VOICE}}},
    }).encode()
    err = ''
    for n in range(6):
        try:
            req = urllib.request.Request(URL, body, {'x-goog-api-key': os.environ['GEMINI_API_KEY'], 'Content-Type': 'application/json'})
            d = json.load(urllib.request.urlopen(req, timeout=180))
            raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            a, sr = sf.read(io.BytesIO(raw), dtype='float32'); assert sr == SR and len(a) > SR * 0.3
            sf.write(path, a, SR); return i, 'ok'
        except Exception as e:
            err = getattr(e, 'read', lambda: b'')().decode('utf8', 'replace')[:300] or repr(e)[:300]
            time.sleep(4 * (n + 1))
    return i, 'NG ' + err

idx = sorted(only) if only else range(len(ch))
with ThreadPoolExecutor(int(os.environ.get('HEIRETSU', '4'))) as ex:
    res = list(ex.map(make, idx))
ng = [r for r in res if r[1].startswith('NG')]
print('ok', sum(r[1] in ('ok', 'aru') for r in res), 'muon', [r[0] for r in res if r[1] == 'muon'], 'NG', ng)
for i, c in enumerate(ch):
    p = f'{out}/{i:03d}.wav'
    if os.path.exists(p): c['dur'] = sf.info(p).duration
json.dump(ch, open(f'{out}/chunks.json', 'w'), ensure_ascii=False, indent=1)
