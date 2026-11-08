"""Tamga Yolu ikonu, açılış ekranı ve Google Play öne çıkan görselini üretir.
Piksel çizimler src/cizimler.js ve src/cizimler2.js içinden okunur.
Kullanım:  python3 araclar/gorseller.py   (ardından: npm run ikonlar)
"""
import re, os
from PIL import Image, ImageDraw, ImageFont

KOK = os.path.join(os.path.dirname(__file__), '..')
src = open(os.path.join(KOK, 'src/cizimler.js'), encoding='utf-8').read()
src2 = open(os.path.join(KOK, 'src/cizimler2.js'), encoding='utf-8').read()
PALET = dict(re.findall(r"^\s+(\w): '(#[0-9a-fA-F]{6})'", src, re.M))
HARITA = {ad: re.findall(r"'([^']*)'", g) for ad, g in re.findall(r"const (\w+) = \[\n(.*?)\];", src + src2, re.S)}
FONT = os.environ.get('YAZI', '/tmp/ps2p.ttf')

def piksel(ad, olcek, ayna=False):
    h = HARITA[ad]; W, H = max(len(r) for r in h), len(h)
    im = Image.new('RGBA', (W * olcek, H * olcek), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for y, s in enumerate(h):
        for x, ch in enumerate(s):
            if ch == '.' or ch not in PALET: continue
            xx = (W - 1 - x) if ayna else x
            d.rectangle([xx * olcek, y * olcek, xx * olcek + olcek - 1, y * olcek + olcek - 1], fill=PALET[ch])
    return im

def gok(w, h):
    im = Image.new('RGB', (w, h)); d = ImageDraw.Draw(im)
    ust, alt = (11, 26, 51), (58, 42, 74)
    for y in range(h):
        t = y / max(1, h - 1)
        d.line([(0, y), (w, y)], fill=tuple(int(ust[i] + (alt[i] - ust[i]) * t) for i in range(3)))
    import random; r = random.Random(3)
    for _ in range(w // 8):
        x, y, s = r.randint(0, w), r.randint(0, int(h * 0.7)), max(2, w // 300)
        d.rectangle([x, y, x + s, y + s], fill=(246, 211, 122) if r.random() < 0.3 else (243, 230, 200))
    return im

def ortala(zemin, im, cx, cy):
    zemin.paste(im, (int(cx - im.width / 2), int(cy - im.height / 2)), im)

def ikon():
    S = 1024; im = gok(S, S); d = ImageDraw.Draw(im)
    d.rectangle([0, int(S * 0.72), S, S], fill=(59, 38, 20)); d.rectangle([0, int(S * 0.72), S, int(S * 0.735)], fill=(78, 106, 42))
    tamga = piksel('TAMGA', 34); ortala(im, tamga, S / 2, S * 0.30)
    kurt = piksel('YAVRU', 38); ortala(im, kurt, S / 2, S * 0.60)
    return im

def acilis():
    S = 2732; im = gok(S, S); d = ImageDraw.Draw(im)
    d.rectangle([0, int(S * 0.62), S, S], fill=(59, 38, 20))
    f1 = ImageFont.truetype(FONT, 190); f2 = ImageFont.truetype(FONT, 130)
    for t, f, y, c in [('TAMGA', f1, 0.30, (224, 168, 58)), ('YOLU', f2, 0.38, (246, 211, 122))]:
        w = d.textlength(t, font=f); d.text(((S - w) / 2 + 12, S * y + 12), t, font=f, fill=(26, 18, 10)); d.text(((S - w) / 2, S * y), t, font=f, fill=c)
    for ad, x, ayna in [('YAVRU', 0.36, True), ('TEMUR', 0.5, False), ('AT', 0.64, False)]:
        p = piksel(ad, 16, ayna); ortala(im, p, S * x, S * 0.62 - p.height / 2)
    p = piksel('ARSLANCIK', 14); ortala(im, p, S * 0.43, S * 0.62 - p.height / 2)
    return im

def one_cikan():
    W, H = 1024, 500; im = gok(W, H); d = ImageDraw.Draw(im)
    d.rectangle([0, int(H * 0.78), W, H], fill=(59, 38, 20))
    f1 = ImageFont.truetype(FONT, 64); f2 = ImageFont.truetype(FONT, 40)
    for t, f, y, c in [('TAMGA', f1, 70, (224, 168, 58)), ('YOLU', f2, 160, (246, 211, 122))]:
        w = d.textlength(t, font=f); d.text(((W - w) / 2 + 5, y + 5), t, font=f, fill=(26, 18, 10)); d.text(((W - w) / 2, y), t, font=f, fill=c)
    for ad, x, ayna, o in [('YAVRU', 0.30, True, 7), ('ARSLANCIK', 0.42, False, 7), ('TEMUR', 0.54, False, 7), ('AT', 0.68, False, 7)]:
        p = piksel(ad, o, ayna); ortala(im, p, W * x, H * 0.78 - p.height / 2)
    return im

ikon().save(os.path.join(KOK, 'assets/icon-only.png'))
ikon().save(os.path.join(KOK, 'assets/icon-foreground.png'))
a = acilis(); a.save(os.path.join(KOK, 'assets/splash.png')); a.save(os.path.join(KOK, 'assets/splash-dark.png'))
one_cikan().save(os.path.join(KOK, 'assets/feature-graphic.png'))
ikon().resize((512, 512), Image.NEAREST).save(os.path.join(KOK, 'store/play-icon-512.png'))
print('görseller üretildi')
