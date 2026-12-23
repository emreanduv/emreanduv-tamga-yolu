#!/usr/bin/env python3
# Mr. Anduv! ortak: açıklamalı mağaza görselleri (Pazarlama Defteri P19; Testers Community, Aralık 2026).
# Oyundan alınmış ham kareyi, üstte başlık + altta açıklama + "Bir Mr. Anduv! yapımıdır." ile
# App Store / Google Play ölçüsünde çerçeveler. Kare oyun içinden olmalı (yapay zekâ ya da sahte kare değil).
# Kullanım: python3 magaza-cerceve.py tanitim.json
#   tanitim.json: {"kok": ".", "cikti": "store/tanitim", "tema": {...}, "yazi": [[aile, kalınlık, woff2], ...],
#                  "kareler": [{"ad": "01-sefer", "ham": {"iphone-6.9": {"tr": "yol.png", "en": ...}, "ipad-13": {...}},
#                               "tr": ["Başlık", "Açıklama"], "en": ["Title", "Caption"]}]}
#   tema: arka (CSS background), baslik, metin, imza (renkler), cerceve (kenar rengi), golge, baslikYazi, metinYazi
# Çıktı: <cikti>/<cihaz>/<dil>/<ad>.png  (iphone-6.9 1320x2868, ipad-13 2064x2752, play 1080x1920; -yatay sürümleri de var)
import asyncio, base64, json, pathlib, sys
from playwright.async_api import async_playwright
CIHAZ = {"iphone-6.9": (1320, 2868), "ipad-13": (2064, 2752), "play": (1080, 1920),
         # yatay oynanan oyunlar için (Yel Kanadı gibi): mağazalar yatay görseli de kabul eder
         "iphone-6.9-yatay": (2868, 1320), "ipad-13-yatay": (2752, 2064), "play-yatay": (1920, 1080)}
IMZA = {"tr": "Bir Mr. Anduv! yapımıdır.", "en": "A Mr. Anduv! production"}
def ust(s, dil):
    return (s.replace('i', 'İ').replace('ı', 'I') if dil == 'tr' else s).upper()
async def main(spec):
    S = json.load(open(spec, encoding='utf-8')); kok = (pathlib.Path(spec).parent / S.get('kok', '.')).resolve()
    T = S['tema']
    # fontsource dosyaları: latin-ext ve latin ayrı alt kümeler; aralık verilmezse sonuncusu ötekini ezer (Türkçe ı latin'dedir)
    ARALIK = {'latin-ext': 'U+0100-0130,U+0132-024F,U+1E00-1EFF,U+20A0-20C0,U+2C60-2C7F,U+A720-A7FF',
              'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'}
    def yuz(a, w, f):
        r = next((v for k, v in ARALIK.items() if f'-{k}-' in pathlib.Path(f).name), None)
        return f"@font-face{{font-family:'{a}';font-weight:{w};src:url('{(kok/f).as_uri()}')" + (f";unicode-range:{r}" if r else "") + "}"
    ff = ''.join(yuz(*y) for y in S['yazi'])
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for k in S['kareler']:
            for cihaz, diller in k['ham'].items():
                W, H = CIHAZ[cihaz]; o = min(W, H) / 1320
                for dil, ham in diller.items():
                    im = (kok / ham); from PIL import Image; iw, ih = Image.open(im).size
                    UH = int(H * .19); AH = int(H * .055)  # başlık ve açıklama + imza bandı
                    KH = H - UH - AH - int(H * .025); KW = int(KH * iw / ih)
                    if KW > W * .88: KW = int(W * .88); KH = int(KW * ih / iw)
                    h, a = k[dil if dil in k else 'en']
                    html = f"""<!doctype html><html><head><meta charset=utf-8><style>{ff}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden}}
body{{background:{T['arka']};display:flex;flex-direction:column;align-items:center;font-family:'{T['metinYazi']}'}}
.u{{height:{UH}px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:0 {int(70*o)}px {int(38*o)}px;box-sizing:border-box;width:100%}}
h1{{font-family:'{T['baslikYazi']}';font-weight:{T.get('baslikKalin',800)};color:{T['baslik']};font-size:{int(T.get('boy',104)*o)}px;line-height:1.02;margin:0;text-shadow:0 {int(6*o)}px 0 {T['golge']},0 {int(10*o)}px {int(30*o)}px rgba(0,0,0,.45)}}
p{{color:{T['metin']};font-weight:600;font-size:{int(50*o)}px;line-height:1.22;margin:{int(20*o)}px 0 0}}
.k{{width:{KW}px;height:{KH}px;border:{int(9*o)}px solid {T['cerceve']};border-radius:{int(60*o)}px;overflow:hidden;box-shadow:0 0 0 {int(5*o)}px {T['golge']},0 {int(24*o)}px {int(70*o)}px rgba(0,0,0,.55)}}
.k img{{width:100%;height:100%;display:block;object-fit:cover}}
.i{{flex:1;display:flex;align-items:center;color:{T['imza']};font-size:{int(30*o)}px;letter-spacing:.05em}}
</style></head><body><div class=u><h1>{ust(h,dil)}</h1><p>{a}</p></div>
<div class=k><img src="data:image/png;base64,{base64.b64encode(im.read_bytes()).decode()}"></div><div class=i>{IMZA[dil]}</div></body></html>"""
                    c = await b.new_context(viewport={"width": W, "height": H}); pg = await c.new_page()
                    t = pathlib.Path('/tmp/_cerceve.html'); t.write_text(html, encoding='utf-8'); await pg.goto(t.as_uri())
                    await pg.evaluate(f"document.fonts.load(\"800 80px '{T['baslikYazi']}'\",'ıİşŞğĞçÇöÖüÜ').then(()=>document.fonts.load(\"600 40px '{T['metinYazi']}'\",'ıİşŞğĞçÇöÖüÜ')).catch(()=>0)")
                    await pg.wait_for_timeout(300)
                    # başlık bandına sığmazsa yazı küçülür (yatay iPad gibi geniş ama alçak ölçüler)
                    await pg.evaluate("()=>{const u=document.querySelector('.u'),h=u.querySelector('h1'),p=u.querySelector('p');for(let i=0;i<40&&(h.offsetHeight+p.offsetHeight+p.offsetTop-h.offsetTop>u.clientHeight*.92||h.scrollWidth>h.clientWidth);i++){h.style.fontSize=(parseFloat(getComputedStyle(h).fontSize)*.95)+'px'}}")
                    out = kok / S['cikti'] / cihaz / dil; out.mkdir(parents=True, exist_ok=True)
                    await pg.screenshot(path=str(out / f"{k['ad']}.png")); await c.close()
                    print('✓', cihaz, dil, k['ad'])
        await b.close()
asyncio.run(main(sys.argv[1]))
