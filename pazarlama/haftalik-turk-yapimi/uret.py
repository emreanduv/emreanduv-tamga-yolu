#!/usr/bin/env python3
"""Haftalık "Türk yapımı oyunlar" sinematik seti (eski Canva tasarımının devamı).

Kullanım: python3 uret.py urunler.json <çıktı klasörü> [3x4|9x16]
3x4  -> 1080x1440 (LinkedIn, Instagram, X)
9x16 -> 1080x1920 (hikâye, TikTok, Shorts kapağı)
"""
import sys, os, json, html
from playwright.sync_api import sync_playwright

KOK = os.path.dirname(os.path.abspath(__file__))
V = json.load(open(sys.argv[1]))
OUT = os.path.abspath(sys.argv[2]); os.makedirs(OUT, exist_ok=True)
BICIM = sys.argv[3] if len(sys.argv) > 3 else '3x4'
W, H = 1080, 1440
F = 'file://' + os.path.join(KOK, 'fonts') + '/'
def yol(p): return 'file://' + os.path.join(KOK, p)
def tr_ust(t): return t.replace('i', 'İ').replace('ı', 'I').upper()
def e(t): return html.escape(t)

LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
def ff(ad, dosya, w):
    return ''.join(f"@font-face{{font-family:'{ad}';font-weight:{w};src:url({F}{dosya}-{k}-{w}-normal.woff2) format('woff2');unicode-range:{r}}}"
                   for k, r in (('latin', LATIN), ('latin-ext', EXT)))
CSS = (ff('Kanit', 'kanit', 600) + ff('Kanit', 'kanit', 700) + ff('DM', 'dm-sans', 500) + ff('DM', 'dm-sans', 700)
       + ff('Corm', 'cormorant-garamond', 600) + """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1440px;overflow:hidden;background:#05070f;font-family:DM,sans-serif;color:#fdf3d7}
.s{position:absolute;inset:0;overflow:hidden}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.ust{position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(#05070fee 0%,#05070fb0 45%,#05070f00 100%)}
.alt{position:absolute;left:0;right:0;bottom:0;height:420px;background:linear-gradient(#05070f00,#05070fd8 70%,#05070f)}
.tur{position:absolute;top:70px;left:0;right:0;text-align:center;font:700 30px DM;letter-spacing:.32em;color:#e9b44c;opacity:.9}
.yeni{position:absolute;top:58px;left:56px;padding:12px 22px 10px;border-radius:999px;background:#e9b44c;color:#1a1204;font:700 30px DM;letter-spacing:.08em;box-shadow:0 0 40px #e9b44c88}
.bas{position:absolute;top:118px;left:84px;right:84px;text-align:center;font-family:Kanit;font-weight:700;line-height:.98;color:#fdf3d7;letter-spacing:-.01em;
 text-shadow:0 0 30px #ffb34766,0 0 70px #ff9a2a44,0 4px 18px #000c}
.bas div{white-space:nowrap}
.bir{position:absolute;left:60px;right:60px;text-align:center;font:700 44px DM;color:#f4b23c;text-shadow:0 2px 12px #000}
.fiyat{position:absolute;left:50%;bottom:150px;transform:translateX(-50%);white-space:nowrap;padding:18px 34px 16px;border-radius:999px;border:2px solid #e9b44c;
 background:#0b0d18cc;font:700 34px DM;color:#fdf3d7;box-shadow:0 0 34px #e9b44c44}
.fiyat b{color:#f4b23c}
.ayak{position:absolute;left:44px;right:44px;bottom:48px;height:60px;display:flex;align-items:center;gap:26px}
.ayak i{flex:1;height:2px;background:linear-gradient(90deg,#e9b44c00,#e9b44c)}
.ayak i+span+i{background:linear-gradient(90deg,#e9b44c,#e9b44c00)}
.ayak span{font:600 50px Corm;color:#e9b44c;white-space:nowrap}
.cer{position:absolute;inset:22px;border:2px solid #e9b44c66;border-radius:26px;pointer-events:none}
.ekran{position:absolute;left:50%;transform:translateX(-50%);border:4px solid #e9b44c;background:#000;overflow:hidden;
 box-shadow:0 0 0 10px #0b0d18,0 0 0 12px #e9b44c55,0 30px 90px #000,0 0 120px #ff9a2a55}
.ekran img{width:100%;height:100%;object-fit:cover;display:block}
""")

def ayak(): return '<div class="ayak"><i></i><span>Mr. Anduv!</span><i></i></div>'

def urun_html(u, n, top):
    if u.get('sanat'):
        k = u.get('kirp')
        if k:  # ekran görüntüsü: üstü koyu göğe bağlanır
            bg = (f'<div class="bg" style="background:linear-gradient(#05070f,#24375a 30%,#4480c6 22%)"></div><div class="bg" style="background-image:url({yol(u["sanat"])});'
                  'background-size:100% auto;background-position:50% 100%;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(#0000 18%,#000 30%)"></div>')
        else:
            bg = f'<div class="bg" style="background-image:url({yol(u["sanat"])})"></div>'
        ek = ''
    else:
        bg = (f'<div class="bg" style="background-image:url({yol(u["ekran"])});filter:blur(28px) brightness(.45) saturate(1.2);transform:scale(1.15)"></div>'
              '<div class="bg" style="background:radial-gradient(ellipse at 50% 70%,#ff9a2a33,#05070f00 60%)"></div>')
        if u['bicim'] == 'telefon':
            ek = f'<div class="ekran" style="top:540px;width:410px;height:660px;border-radius:44px"><img src="{yol(u["ekran"])}" style="object-position:50% 0"></div>'
        else:
            ek = f'<div class="ekran" style="top:640px;width:900px;height:506px;border-radius:26px"><img src="{yol(u["ekran"])}"></div>'
    satir = ''.join(f'<div>{e(s)}</div>' for s in u['baslik'].split('\n'))
    yeni = '<div class="yeni">YENİ</div>' if u.get('rozet') else ''
    fiyat = f'<div class="fiyat"><b>{e(u["fiyat"])}</b> · Reklamsız</div>'
    return f'''<div class="s">{bg}<div class="ust"></div><div class="alt"></div>{ek}
<div class="tur">{e(tr_ust(u["tur"]))}</div>{yeni}<div class="bas" id="bas">{satir}</div><div class="bir" id="bir">{e(u["bir"])}</div>
{fiyat}{ayak()}<div class="cer"></div></div>'''

def kapak_html():
        return f'''<div class="s"><div class="bg" style="background-image:url({yol(V["kapak"])})"></div>
<div class="tur" style="top:96px">{e(tr_ust(V["tarih"]))} · {len(V["urunler"])} YAPIM</div>
<div class="bas" id="bas" style="top:200px;font-size:150px;color:#f6deb0"><div>Türk yapımı</div><div>oyunlar,</div><div>tek isimde.</div></div>
<div class="bir" style="top:700px;color:#e9a43a;font-size:50px">Kaydır →</div>
<div class="ayak" style="bottom:52px"><i></i><span>Mr. Anduv!</span><i></i></div></div>'''

def kapanis_html():
    adim = lambda y, n, t, op=1: (f'<div style="position:absolute;top:{y}px;left:100px;width:120px;text-align:right;font:700 92px/1 Kanit;color:#ffcd7b;opacity:{op}">{n}.</div>'
                                  f'<div style="position:absolute;top:{y+26}px;left:245px;font:500 54px/1 DM;color:#f9f0d9">{t}</div>')
    return f'''<div class="s"><div class="bg" style="background-image:url({yol(V["kapanis"])})"></div>
<div class="bas" style="top:96px;font-size:165px;color:#f9f0d9;line-height:.95"><div>Hepsi</div><div>tek sayfada.</div></div>
<div style="position:absolute;top:637px;left:187px;font:500 64px/1 DM;color:#f9f0d9">Emre Anduv</div>
{adim(916,1,"App Store’u aç",.9)}{adim(1044,2,"Ara: Emre Anduv",.9)}{adim(1170,3,"Geliştiriciler’e dokun",.75)}
<div style="position:absolute;top:1300px;left:0;right:0;text-align:center;font:700 32px DM;color:#ffcd7b"><span style="background:#05070fe6;padding:6px 22px;border-radius:30px;box-shadow:0 0 18px 10px #05070fe6">Reklamsız · Türkçe ve English · emreanduv.github.io</span></div>
<div style="position:absolute;top:1352px;left:0;right:0;text-align:center;font:500 30px DM;color:#ffcd7bcc">Bir Mr. Anduv! yapımıdır. · 1923</div></div>'''

SIGDIR = '''<script>
window.HAZIR=false;
(async()=>{await document.fonts.load('700 100px Kanit','ıİşŞğĞçÇöÖüÜ');await document.fonts.ready;
const b=document.getElementById('bas'), r=document.getElementById('bir');
if(b){let fs=parseFloat(b.style.fontSize)||({BAS});b.style.fontSize=fs+'px';
 const sig=()=>[...b.children].every(d=>{const x=document.createRange();x.selectNodeContents(d);return x.getBoundingClientRect().width<=b.clientWidth});
 while(!sig()&&fs>60){fs-=3;b.style.fontSize=fs+'px'}
 if(r){r.style.top=(b.offsetTop+b.offsetHeight+18)+'px'}}
window.HAZIR=true})();
</script>'''

def sayfa(govde, bas=170):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{govde}{SIGDIR.replace("{BAS}", str(bas))}</body></html>'

sayfalar = [('kapak', kapak_html(), 150)]
for i, u in enumerate(V['urunler']):
    tek = '\n' not in u['baslik']
    sayfalar.append((u['ikon'], urun_html(u, i, 0), 170 if tek else 150))
sayfalar.append(('kapanis', kapanis_html(), 165))

with sync_playwright() as p:
    br = p.chromium.launch()
    pg = br.new_page(viewport={'width': W, 'height': H})
    tmp = os.path.join(OUT, '_s.html')
    for k, (ad, g, bas) in enumerate(sayfalar, 1):
        open(tmp, 'w').write(sayfa(g, bas)); pg.goto('file://' + tmp)
        pg.wait_for_function('window.HAZIR===true'); pg.wait_for_timeout(250)
        dosya = os.path.join(OUT, f'tyo-{k:02d}.png')
        pg.screenshot(path=dosya)
        if BICIM == '9x16':
            from PIL import Image, ImageFilter
            a = Image.open(dosya).convert('RGB')
            t = a.resize((1440, 1920)).crop((180, 0, 1260, 1920)).filter(ImageFilter.GaussianBlur(40))
            t = Image.blend(t, Image.new('RGB', t.size, (5, 7, 15)), .55)
            t.paste(a, (0, 240)); t.save(dosya.replace('.png', '-hikaye.png')); os.remove(dosya)
    os.remove(tmp); br.close()
print(len(sayfalar), 'görsel')
