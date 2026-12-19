# ElevenLabs ses Reels'i: ses kurgusu (19 Aralık 2026).
# Seslendirme yalnız Emre'nin kendi ElevenLabs sesleri (TR: Turkish Standard v4, EN: English library sesi) ve
# Dönen Sofra'nın oyun içindeki şef replikleri (yine Emre'nin klonu). Müzik yatağı Dönen Sofra piyanosu (kendi oyunumuzun).
# Çıktı: ses.wav, veri.json (sahne zamanları, kelime zamanları, kare başına ses zarfı)
import json, subprocess, numpy as np, os
SR = 48000; FPS = 30
K = os.path.dirname(os.path.abspath(__file__)); DS = '/home/claude/donen-sofra/www/'
def oku(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True)
    return np.frombuffer(r.stdout, np.float32).copy()
TR = json.load(open(K + '/transkript.json'))   # generation_id -> words
# sahne: (ad, etiket, başlangıç sn, dosya, transkript kimliği)
SAH = [('kanca', '', 0.4, 'ham/r1.audio', 'Xf8tVj5DYp9dXeQgL2M6'),
       ('reklam', 'REKLAM', 4.8, 'ham/r2.audio', '5VgJSiHrazTWQOO7lS5t'),
       ('belgesel', 'BELGESEL', 9.0, 'ham/r3.audio', 'z4tvB3QvuAlalxlX9003'),
       ('oyun', 'OYUN', 14.4, None, None),
       ('masal', 'MASAL', 20.2, 'ham/r4.audio', 'oYh4C2RYtD9ZdCBA4n4J'),
       ('ingilizce', 'ENGLISH', 26.9, 'ham/r5.audio', 'CvVsLSeHE3soLSjyNgwB'),
       ('davet', '', 30.7, 'ham/r6.audio', 'XtdkLGVSbmDLm001HXAy'),
       ('son', '', 40.6, None, None)]
L = 44.5; N = int(L * SR)
ses = np.zeros(N, np.float32); oyun = np.zeros(N, np.float32)
def koy(b, x, t, v=1.0):
    i = int(t * SR); j = min(N, i + len(x)); b[i:j] += x[:j - i] * v
kelime = []
for ad, et, t, f, g in SAH:
    if f:
        koy(ses, oku(K + '/' + f), t)
        ic = False
        for w in TR[g]:
            if w['type'] != 'word': continue
            if w['text'].startswith('['): ic = True
            if ic:
                if w['text'].endswith(']'): ic = False
                continue
            kelime.append({'s': round(t + w['start'], 3), 'e': round(t + w['end'], 3), 'w': w['text'], 'sahne': ad})
# oyun: Dönen Sofra'nın şefi (oyunun kendi replikleri) + lokanta uğultusu ve tabak/kasa sesleri
t0 = 14.4
for dl, dosya, v in [(0.3, 'ses/tr_hosgeldin.mp3', .95), (1.9, 'ses/tr_harika.mp3', .95), (3.6, 'ses/tr_tesekkur.mp3', .95)]:
    koy(ses, oku(DS + dosya), t0 + dl, v)
for dl, dosya, v in [(0.1, 'ses/kapi1.mp3', .5), (0.9, 'ses/tabak1.mp3', .6), (1.5, 'ses/tabak2.mp3', .6), (2.4, 'ses/kasa1.mp3', .7),
                     (3.0, 'ses/tabak1.mp3', .55), (3.4, 'ses/para1.mp3', .6), (4.6, 'ses/kasa2.mp3', .6)]:
    koy(oyun, oku(DS + dosya), t0 + dl, v)
amb = oku(DS + 'ses/ortam.mp3'); a0, a1 = int(t0 * SR), int((t0 + 5.6) * SR)
seg = np.resize(amb, a1 - a0) * .45; r = int(.4 * SR); seg[:r] *= np.linspace(0, 1, r); seg[-r:] *= np.linspace(1, 0, r); oyun[a0:a1] += seg
# müzik yatağı: oyunun piyanosu, konuşmada kısılır
muz = np.resize(oku(DS + 'muzik/piyano.m4a'), N) * .16
zarf = np.convolve(np.abs(ses), np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
muz *= 1 - .55 * np.clip(zarf * 12, 0, 1)
muz[int(t0 * SR):int((t0 + 5.6) * SR)] *= .35   # oyun sahnesinde oyunun kendi sesi öne çıkar
k = int(2.5 * SR); muz[-k:] *= np.linspace(1, 0, k); muz[:int(.6 * SR)] *= np.linspace(0, 1, int(.6 * SR))
mix = ses + oyun + muz
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.3) / np.tanh(1.3) * .9
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ac', '2', K + '/ses.wav'],
               input=mix.astype(np.float32).tobytes(), check=True)
# kare başına zarf: dalga çizimi yalnız konuşmaya (senin sesine) bakar
nk = int(L * FPS); hop = SR // FPS
env = [float(np.sqrt(np.mean(ses[i * hop:(i + 1) * hop] ** 2))) if (i + 1) * hop <= N else 0 for i in range(nk)]
m = max(env); env = [round(min(1, e / m * 1.6), 3) for e in env]
json.dump({'L': L, 'fps': FPS, 'sahne': [{'ad': a, 'et': e, 't': t} for a, e, t, f, g in SAH], 'kelime': kelime, 'env': env},
          open(K + '/veri.json', 'w'), ensure_ascii=False)
print('ok', L, 'sn', len(kelime), 'kelime', nk, 'kare')
