#!/usr/bin/env python3
"""Ayarlar eşliği denetimi (Emre, 26 Aralık 2026: "settings maddelerinin tüm oyun ve uygulamalarımızda benzer ya da aynı
şekilde var olduğundan eksiksiz emin olalım"). Gelişim Defteri G150, G152, G125, G158, G160, G162, G163, G164.
Her ürünün gönderilen kodunda (uzak dal; MrAnduvOS'un oyunlar.json listesi) ayar satırlarını ve ortak çekirdeklerin kaynakla
birebir aynı olup olmadığını arar, Markdown tablo yazar. Bir ✗ ya da FARKLI varsa çıkış 1.
Kullanım: python3 ortak/ayar-esligi.py <repoların klonlandığı kök> <mranduvos oyunlar/oyunlar.json> [ortak dizini]
Sınır: işaret araması (yazı ve dosya adı). Godot (km3) ve Unity (Uç Yurdu, Kervansaray) için ayrı ölçüt gerekir; tabloda yazılır."""
import json, subprocess, sys, re, hashlib, os
KOK, LISTE = sys.argv[1:3]
ORTAK = sys.argv[3] if len(sys.argv) > 3 else os.path.dirname(os.path.abspath(__file__))

def git(repo, *a):
    return subprocess.run(['git', '-C', os.path.join(KOK, repo), *a], capture_output=True).stdout

# ölçüt: (ad, [dosya adı ya da regex]) — biri tutarsa var
OLC = [
    ('Dil', [r'English', r'Türkçe']),            # ikisi birden
    ('Tema S/A/K', [r'(?i)sistem', r'prefers-color-scheme']),
    ('Müzik', [r'ses-ayar\.js|SesAyar\.muzik|SesAyar\.kur']),
    ('Efekt', [r'ses-ayar\.js|SesAyar\.efekt|SesAyar\.kur']),
    ('Konuşma', [r'ses-ayar\.js|SesAyar\.konusma|SesAyar\.kur']),
    ('Grafik', [r'grafik-ayar\.js|GrafikAyar\.kur|grafik_uygula|GrafikAyar']),
    ('Ekran ölçeği', [r'(?i)ekran ölçeği|olcekYaz|ui_olcek|ölçek']),
    ('Yazı boyutu', [r'yazi-boyutu\.js|YaziBoyutu\.kur']),
    ('Kaydet (G162)', [r'ayarlar\.js|AyarEkrani\.ac|Değişiklikleri kaydet']),
    ('Bildirim', [r'bildirim-ortak\.js|BildirimOrtak\.kur']),
    ('Tam Sürüm', [r'tam-surum\.js|TamSurum\.kur|Tam Sürüm']),
    ('Verilerimi sil', [r'Verilerimi sil']),
    ('Bize yaz', [r'mailto:|Bize yaz']),
    ('Lisanslar', [r'Lisanslar|Lisans ve kaynak|Licenses']),
    ('Arkadaşına öner', [r'Arkadaşına öner']),
    ('Diğer oyunlar', [r'vitrin\.js|Vitrin\.kur|Diğer oyunlarımız|Oyunlarımız']),
    ('Geri tuşu', [r'geri-tusu\.js|GeriTusu|backButton']),
]
CEKIRDEK = ['ses-ayar.js', 'grafik-ayar.js', 'yazi-boyutu.js', 'ayarlar.js', 'ses-kurtarici.js', 'tam-surum.js', 'vitrin.js', 'geri-tusu.js']
kaynak = {c: hashlib.sha1(open(os.path.join(ORTAK, c), 'rb').read()).hexdigest() for c in CEKIRDEK if os.path.exists(os.path.join(ORTAK, c))}

urunler = json.load(open(LISTE))['oyunlar']
# CBM'in kaynağı legend-heads cbm4-kaynak (champion-4 derlenmiş tek dosya); KM'nin ayarları km3'te, Klasik www'de
for u in urunler:
    if u['anahtar'] == 'champion-battle': u.update(repo='legend-heads', dal='cbm4-kaynak', dizin='src')
    if u['anahtar'] == 'kaptan-mecit': u['dizin'] = 'km3'
urunler.append({'anahtar': 'km-klasik', 'ad': 'Kaptan Mecit Klasik', 'repo': 'kaptan-mecit', 'dizin': 'www'})
sonuc = []
for u in urunler:
    repo, dal, diz = u['repo'], u.get('dal'), u.get('dizin', 'www')
    if not os.path.isdir(os.path.join(KOK, repo)): sonuc.append((u['ad'], None, 'repo yok')); continue
    ref = 'origin/' + (dal or (git(repo, 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD').decode().strip().split('/', 1)[-1] or 'main'))
    yollar = [diz] if diz not in ('dist', '.') else ['src', 'public', 'index.html']
    if diz == '.': yollar = ['.']
    dosyalar = [f for f in git(repo, 'ls-tree', '-r', '--name-only', ref, '--', *yollar).decode().splitlines()
                if re.search(r'\.(html|js|mjs|ts|tsx|jsx|gd|cs)$', f) and 'node_modules' not in f and '/vendor/' not in f and not f.endswith('.min.js')]
    metin = ''
    cek = {}
    for f in dosyalar:
        b = git(repo, 'show', f'{ref}:{f}')
        if len(b) > 6_000_000: continue
        ad = os.path.basename(f)
        if ad in kaynak: cek[ad] = 'aynı' if hashlib.sha1(b).hexdigest() == kaynak[ad] else 'FARKLI'
        metin += b.decode('utf-8', 'ignore') + '\n'
    sat = {}
    for ad, pat in OLC:
        if ad == 'Dil': sat[ad] = all(re.search(p, metin) for p in pat)
        else: sat[ad] = any(re.search(p, metin) for p in pat)
    sonuc.append((u['ad'], sat, cek, ref, len(dosyalar)))

bas = [o[0] for o in OLC]
print('| Ürün | ' + ' | '.join(bas) + ' | çekirdek farkı |')
print('|---' * (len(bas) + 2) + '|')
for s in sonuc:
    if s[1] is None: print(f'| {s[0]} | ' + 'repo yok |' * (len(bas) + 1)); continue
    ad, sat, cek, ref, n = s
    fark = ', '.join(k for k, v in cek.items() if v == 'FARKLI') or '—'
    print(f'| {ad} ({ref.split("/",1)[1]}, {n} dosya) | ' + ' | '.join('✓' if sat[b] else '✗' for b in bas) + f' | {fark} |')
eksik = sum(1 for s in sonuc if s[1] is not None for b in bas if not s[1][b])
fark = sum(1 for s in sonuc if s[1] is not None for v in s[2].values() if v == 'FARKLI')
print(f'\nEksik hücre: {eksik} · kaynaktan farklı çekirdek: {fark}')
sys.exit(1 if eksik or fark else 0)
