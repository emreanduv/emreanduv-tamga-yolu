#!/usr/bin/env python3
# Haftalık "Türk yapımı oyunlar ve uygulamalar" seti. Kullanım: vitrin_haftalik.py urunler.json cikti/ [4x5|9x16]
import asyncio,sys,json,base64,os,io
from PIL import Image
from playwright.async_api import async_playwright
KOK=os.path.dirname(os.path.abspath(__file__))
V=json.load(open(sys.argv[1])); OUT=sys.argv[2]; O=sys.argv[3] if len(sys.argv)>3 else '4x5'
os.makedirs(OUT,exist_ok=True); W,H={'4x5':(540,675),'9x16':(540,960)}[O]; TALL=O=='9x16'
IK=os.path.join(KOK,'ikon')+'/'; F=os.path.join(KOK,'fonts')+'/'
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
def jpg(p,w=1400):
    i=Image.open(p).convert('RGB')
    if i.width>w: i=i.resize((w,int(i.height*w/i.width)),Image.LANCZOS)
    b=io.BytesIO(); i.save(b,'JPEG',quality=90); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
def tr_ust(t): return t.replace('i','İ').replace('ı','I').upper()
def ikon(k): return jpg(IK+k+'.png',300)
LAT='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
EXT='U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
def ff(fam,file,w): return ''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,{b64(F+f'{file}-{s}-{w}-normal.woff2')}) format('woff2');unicode-range:{r}}}" for s,r in (('latin',LAT),('latin-ext',EXT)))
CSS=ff('BC','barlow-condensed',700)+ff('BC','barlow-condensed',800)+ff('BC','barlow-condensed',500)+ff('DM','dm-sans',500)+ff('DM','dm-sans',700)+f"""
*{{margin:0;box-sizing:border-box}}
body{{width:{W}px;height:{H}px;overflow:hidden;position:relative;color:#f7efdc;font-family:'DM',sans-serif;
background:radial-gradient(120% 80% at 50% 0%,#2a2350 0%,#121633 45%,#0a0d1f 100%)}}
.yildiz{{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 12% 18%,#fff8 50%,transparent 51%),radial-gradient(1px 1px at 78% 9%,#fff7 50%,transparent 51%),radial-gradient(1.4px 1.4px at 61% 27%,#ffe9a8aa 50%,transparent 51%),radial-gradient(1px 1px at 33% 6%,#fff6 50%,transparent 51%),radial-gradient(1px 1px at 90% 32%,#fff5 50%,transparent 51%),radial-gradient(1px 1px at 6% 40%,#fff5 50%,transparent 51%)}}
.cizgi{{position:absolute;left:7%;right:7%;height:1px;background:linear-gradient(90deg,transparent,#e9c46a99,transparent)}}
.ust{{position:absolute;top:4.4%;left:7%;right:7%;display:flex;justify-content:space-between;font-family:'BC';font-weight:700;letter-spacing:4px;font-size:12px;color:#e9c46a}}
.alt{{position:absolute;bottom:3.6%;left:7%;right:7%;display:flex;justify-content:space-between;align-items:flex-end;font-size:11.5px;color:#d8ccb0}}
.alt b{{font-family:'BC';font-weight:800;font-size:15px;letter-spacing:1px;color:#e9c46a}}
"""
UST=lambda s:f'<div class="yildiz"></div><div class="ust"><span>TÜRK YAPIMI OYUNLAR VE UYGULAMALAR</span><span>{s}</span></div><div class="cizgi" style="top:8.2%"></div>'
ALT='<div class="cizgi" style="bottom:9%"></div><div class="alt"><span><b>App Store’da</b> · “Emre Anduv” diye arat</span><span>Bir Mr. Anduv! yapımıdır.</span></div>'
U=V['urunler']; N=len(U); TOP=N+2
def kapak():
    hucre=''.join(f'<div style="text-align:center;width:88px"><img src="{ikon(u["ikon"])}" style="width:74px;height:74px;border-radius:17px;box-shadow:0 8px 22px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.08)"><div style="margin-top:7px;font-size:10.5px;line-height:1.15;color:#efe4c8">{u["ad"].split(":")[0]}</div></div>' for u in U)
    return f'''{UST(f"01 / {TOP:02d}")}
<div style="position:absolute;top:{'15%' if TALL else '13%'};left:7%;right:7%">
 <div style="font-family:'BC';font-weight:700;letter-spacing:3px;font-size:14px;color:#e9c46a">{tr_ust(V['tarih'])} · BU HAFTA</div>
 <div style="margin-top:10px;font-family:'BC';font-weight:800;font-size:54px;line-height:.98">Türk yapımı<br>oyunlar ve<br>uygulamalar</div>
 <div style="margin-top:12px;font-size:15px;line-height:1.45;color:#d8ccb0">App Store’daki {N} yapımımız tek listede: destan, futbol, tarih, simülasyon ve gündelik hayat.</div>
</div>
<div style="position:absolute;top:{'52%' if TALL else '53%'};left:5%;right:5%;display:flex;flex-wrap:wrap;justify-content:center;gap:{'22px 8px' if TALL else '16px 6px'}">{hucre}</div>{ALT}'''
def kart(k,u):
    rozet=f'<span style="margin-left:8px;padding:2px 8px;border-radius:999px;background:#e9c46a;color:#1a1408;font-family:BC;font-weight:800;font-size:12px;letter-spacing:1px;vertical-align:4px">{u["rozet"]}</span>' if u.get('rozet') else ''
    ih='46%' if TALL else '41%'
    return f'''{UST(f"{k:02d} / {TOP:02d}")}
<div style="position:absolute;top:11%;left:7%;right:7%;height:{ih};border-radius:18px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.55),0 0 0 1px rgba(233,196,106,.25)">
 <img src="{jpg(os.path.join(KOK,u["gorsel"]))}" style="width:100%;height:100%;object-fit:cover;object-position:{u.get("poz","50% 50%")}"></div>
<div style="position:absolute;top:{'60%' if TALL else '55.5%'};left:7%;right:7%">
 <div style="display:flex;align-items:center;gap:14px">
  <img src="{ikon(u["ikon"])}" style="width:68px;height:68px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.5)">
  <div><div style="font-family:BC;font-weight:700;font-size:12.5px;letter-spacing:2.5px;color:#e9c46a">{tr_ust(u["tur"])}</div>
   <div style="font-family:BC;font-weight:800;font-size:{30 if len(u["ad"])<20 else 25}px;line-height:1.02">{u["ad"]}{rozet}</div></div>
 </div>
 <div style="margin-top:12px;font-family:BC;font-weight:700;font-size:19px;color:#f2dfae">{u["bir"]}</div>
 <div style="margin-top:6px;font-size:14px;line-height:1.5;color:#e2d7bd">{u["metin"]}</div>
 <div style="margin-top:12px;display:inline-block;padding:5px 12px;border:1px solid #e9c46a88;border-radius:999px;font-size:12.5px;color:#f2dfae">{u["fiyat"]} · Türkçe ve English · Reklamsız</div>
</div>{ALT}'''
def son():
    return f'''{UST(f"{TOP:02d} / {TOP:02d}")}
<div style="position:absolute;top:{'26%' if TALL else '20%'};left:7%;right:7%;text-align:center">
 <div style="font-family:BC;font-weight:800;font-size:46px;line-height:1">Hepsi App Store’da.</div>
 <div style="margin-top:14px;font-size:16px;line-height:1.5;color:#d8ccb0">App Store’da “Emre Anduv” diye arat ya da vitrine bak:</div>
 <div style="margin-top:14px;display:inline-block;padding:12px 26px;border-radius:999px;background:#e9c46a;color:#1a1408;font-family:BC;font-weight:800;font-size:24px">emreanduv.github.io</div>
 <div style="margin-top:26px;font-size:14.5px;line-height:1.7;color:#e2d7bd">Her pazartesi yeni sürümler ve yeni yapımlarla<br>bu listeyi güncelliyoruz.</div>
 <div style="margin-top:22px;font-family:BC;font-weight:700;letter-spacing:3px;font-size:14px;color:#e9c46a">REKLAM YOK · TÜRKÇE · ENGLISH</div>
 <div style="margin-top:30px;font-family:BC;font-weight:800;font-size:30px;color:#f2dfae">1923</div>
</div>{ALT}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':W,'height':H},device_scale_factor=2)
        sl=[kapak()]+[kart(i+2,u) for i,u in enumerate(U)]+[son()]
        for i,h in enumerate(sl,1):
            await pg.set_content(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{h}</body></html>')
            await pg.evaluate("Promise.all([document.fonts.load('800 20px BC','ıİşŞğĞçÇöÖüÜ'),document.fonts.load('500 14px DM','ıİşŞğĞçÇöÖüÜ')])");await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'{OUT}/tyo-{i:02d}.png')
        await b.close(); print(len(sl),'görsel')
asyncio.run(main())
