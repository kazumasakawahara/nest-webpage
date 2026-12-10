# 使い方: python kumitate.py <音声フォルダ(chunks.json と 000.wav…)> <コマのフォルダ> <解説動画.mp4> <出力.mp4>
# 前半（9枚目まで）→ 解説動画 → 後半 を一本にする。1280x720・24fps
import json, subprocess, sys, os, numpy as np, soundfile as sf
A, K, MID, OUT = sys.argv[1:5]
ch = json.load(open(f'{A}/chunks.json'))
SR = 24000
def totonoe(a):
    # 区切りごとに声の大きさがそろうようにし、前後の余分な無音を落とす
    nz = np.where(np.abs(a) > 0.01)[0]
    if not len(nz): return a
    a = a[max(0, nz[0] - 1200):nz[-1] + 2400]
    g = min(0.11 / max(float(np.sqrt((a ** 2).mean())), 1e-4), 3.0, 0.95 / float(np.abs(a).max()))
    return (a * g).astype(np.float32)
def part(idx, name):
    audio = [np.zeros(int(SR * 1.2), dtype=np.float32)]; lines = []; first = True
    for n, i in enumerate(idx):
        a, sr = sf.read(f'{A}/{i:03d}.wav', dtype='float32'); assert sr == SR; a = totonoe(a)
        nxt = ch[idx[n + 1]] if n + 1 < len(idx) else None
        gap = 2.0 if nxt is None else (1.3 if nxt['frame'] != ch[i]['frame'] else (0.7 if nxt['who'] != ch[i]['who'] else 0.45))
        d = len(a) / SR + gap + (1.2 if first else 0); first = False
        audio += [a, np.zeros(int(SR * gap), dtype=np.float32)]
        lines += [f"file '{os.path.abspath(K)}/{i:03d}.png'", f'duration {d:.3f}']
    lines.append(lines[-2])
    open(f'{name}.txt', 'w').write('\n'.join(lines) + '\n')
    sf.write(f'{name}.wav', np.concatenate(audio), SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{name}.txt', '-i', f'{name}.wav',
        '-vf', 'fps=24,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-tune', 'stillimage',
        '-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-ac', '1', '-shortest', f'{name}.mp4'], check=True)
part([i for i, c in enumerate(ch) if c['frame'] <= 9], 'zenhan')
part([i for i, c in enumerate(ch) if c['frame'] > 9], 'kouhan')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'zenhan.mp4', '-i', MID, '-i', 'kouhan.mp4', '-filter_complex',
    '[0:v]setsar=1[v0];[1:v]scale=1280:720,fps=24,format=yuv420p,setsar=1[v1];[2:v]setsar=1[v2];'
    '[0:a]aresample=44100[a0];[1:a]aresample=44100,aformat=channel_layouts=mono[a1];[2:a]aresample=44100[a2];'
    '[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]', '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', os.environ.get('CRF', '27'), '-g', '240', '-c:a', 'aac', '-b:a', '48k', '-ac', '1', '-movflags', '+faststart', OUT], check=True)
