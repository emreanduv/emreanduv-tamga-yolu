#!/usr/bin/env python3
"""G140 "Kendi müziğinle oyna" (2.5.1, 16 Ara 2026) ses katmanını geri alır — G156 (22 Ara 2026).

Neden: Malazgirt'te müzik açıkken oyun iPhone'da saniyede 58 kareden 20'ye düştü. G140 ile gelen dış ses
denetimi (iOS SesKoruyucu: isOtherAudioPlaying / secondaryAudioShouldBeSilencedHint, 2 sn'lik saat,
navigator.audioSession türü değiştirme; Android isMusicActive denetimi) ve ses-kurtarici v4–v7 geri alınınca
(2.5.10) oyun yeniden akıcı oldu (Emre, 22 Ara 2026: "oldu").

Kullanım:  python3 ortak/dis-muzik-geri-al.py <ürün deposu>
  1. Her ses-kurtarici.js → ortak/ses-kurtarici.js (v8 = v3 davranışı + eski API'ler etkisiz)
  2. iOS SesKoruyucu: dış ses fonksiyonları, gözlemcisi ve webeDisSes() çağrıları silinir.
  3. Android MainActivity: isMusicActive denetimi, disSes alanı, disDenetim ve onPause eki silinir.
"""
import os, re, subprocess, sys
BU = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLA = ('pardus/', 'node_modules/', 'build/', 'dist/')
DIS = ('disSesVar', 'disSesDegisti', 'webeDisSes', 'disSesGonder', 'sonDisSes', 'denetimSaati')

def ls(kok):
    return [f for f in subprocess.run(['git', 'ls-files'], cwd=kok, capture_output=True, text=True).stdout.split('\n') if f and not f.startswith(ATLA)]

def ios_temizle(s):
    if 'webeDisSes' not in s and 'disSesVar' not in s: return s
    L = s.split('\n'); out = []; i = 0
    while i < len(L):
        l = L[i]
        if '// Dışarıda (başka uygulamada) ses çalıyor mu?' in l:
            i += 1
            while i < len(L):
                m = re.match(r'^    (?:@objc |private |override |final )*(?:func|var|let) (\w+)', L[i])
                if m and m.group(1) not in DIS: break
                i += 1
            continue
        if re.match(r'^\s*webeDisSes\(\)\s*$', l) or 'silenceSecondaryAudioHintNotification' in l or l.startswith('// v4 (16 Ara 2026, G140)'):
            i += 1; continue
        out.append(l); i += 1
    return '\n'.join(out)

def and_temizle(s):
    if 'isMusicActive' not in s and 'disDenetim' not in s: return s
    s = re.sub(r'\n    private boolean disSes = false;\n    private final Runnable disDenetim = new Runnable\(\) \{.*?\n    \};\n', '\n', s, flags=re.S)
    s = re.sub(r'\n    @Override\n    public void onPause\(\) \{\n[^\n]*disDenetim[^\n]*\n        super\.onPause\(\);\n    \}\n', '\n', s)
    # Kervan/KM/CBM türü: kurtarma çağrısı dış ses bildirimiyle tek satırda → yalnız kurtarma kalır
    s = re.sub(r'final String js = "window\.sesKurtarDisSes[^;]*;(window\.sesKurtar&&window\.sesKurtar\(\))";', r'final String js = "\1";', s)
    keep = []
    for l in s.split('\n'):
        if any(k in l for k in ('isMusicActive', 'sesKurtarDisSes', 'disDenetim', 'Dışarıda müzik (Spotify', 'Dış müzik durunca', "2 sn'de bir bakılır", 'AUDIO_SERVICE')): continue
        if re.match(r'^\s*final String dis = ', l): continue
        keep.append(l)
    return '\n'.join(keep)

def main():
    kok = os.path.abspath(sys.argv[1]); yeni = open(os.path.join(BU, 'ortak/ses-kurtarici.js'), encoding='utf-8').read(); r = []
    for f in ls(kok):
        p = os.path.join(kok, f)
        if f.endswith('ses-kurtarici.js') and open(p, encoding='utf-8').read() != yeni:
            open(p, 'w', encoding='utf-8').write(yeni); r.append(f + ': v8')
        elif f.endswith('.swift') or f.endswith('.java'):
            s = open(p, encoding='utf-8').read()
            t = ios_temizle(s) if f.endswith('.swift') else and_temizle(s)
            if t != s: open(p, 'w', encoding='utf-8').write(t); r.append(f + ': dış ses denetimi kaldırıldı')
    for f in ls(kok):
        if f.endswith(('.swift', '.java')):
            s = open(os.path.join(kok, f), encoding='utf-8').read()
            if re.search(r'webeDisSes|disSesVar|isMusicActive|isOtherAudioPlaying|disDenetim', s): r.append('!! ' + f + ': kalıntı var, elle bakılmalı')
    print('\n'.join(r) or 'Değişiklik yok.')

if __name__ == '__main__': main()
