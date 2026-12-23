# 使い方: GEMINI_API_KEY=… python3 synth.py <台本.json> <出力フォルダ> [番号 …]
# 語りの一区切りごとに、Google の音声合成（gemini-3.8-flash-tts、声 Orus）で 000.wav… を作り、長さを chunks.json に書く。
import base64, json, os, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
MODEL, VOICE = 'gemini-3.8-flash-tts', 'Orus'
URL = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
KIHON = '日本語の解説動画の語り。聞き手には高齢の方もいるので、ゆっくり、はっきり、落ち着いて。'
STYLE = {'': 'あたたかく、静かに語りかける。押しつけがましくなく、間を大事に。',
         '世話人': '語り手が、親切で手際のいい世話人さんのせりふを、明るくさらりと言う。',
         '問い': '大事な問いかけ。ひと呼吸おいて、ゆっくり、静かに。'}
src, out = sys.argv[1], sys.argv[2]; only = {int(x) for x in sys.argv[3:]}
os.makedirs(out, exist_ok=True); ch = json.load(open(src))
def make(i):
    c = ch[i]; path = f'{out}/{i:03d}.wav'
    if os.path.exists(path) and i not in only: return i, 'aru'
    body = json.dumps({'contents': [{'role': 'user', 'parts': [{'text': c['tts'], 'speech_metadata': {'style': KIHON + STYLE[c['who']]}}]}],
        'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'voice': VOICE}}}}).encode()
    err = ''
    for n in range(5):
        try:
            req = urllib.request.Request(URL, body, {'x-goog-api-key': os.environ['GEMINI_API_KEY'], 'Content-Type': 'application/json'})
            d = json.load(urllib.request.urlopen(req, timeout=180))
            raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            fmt = [] if raw[:4] == b'RIFF' else ['-f', 's16le', '-ar', '24000', '-ac', '1']
            subprocess.run(['ffmpeg', '-v', 'error', '-y', *fmt, '-i', 'pipe:0', '-ar', '24000', '-ac', '1', path], input=raw, check=True)
            return i, 'ok'
        except Exception as e:
            err = getattr(e, 'read', lambda: b'')().decode('utf8', 'replace')[:300] or repr(e)[:300]; time.sleep(15 * (n + 1))
    return i, 'NG ' + err
idx = sorted(only) if only else range(len(ch))
with ThreadPoolExecutor(2) as ex: res = list(ex.map(make, idx))
print(res)
for i, c in enumerate(ch):
    p = f'{out}/{i:03d}.wav'
    if os.path.exists(p):
        c['dur'] = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
json.dump(ch, open(f'{out}/chunks.json', 'w'), ensure_ascii=False, indent=1)
