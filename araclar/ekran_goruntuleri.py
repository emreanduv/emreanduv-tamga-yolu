"""App Store / Google Play ekran görüntüleri: oyunu gerçek telefon ölçüsünde açar, sahneleri kurar, üstüne kısa başlık koyar.
Kullanım: npm run build && python3 araclar/ekran_goruntuleri.py   → store/screenshots-ios/<dil>/iphone-*.png, ipad-*.png"""
import os, sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
YAZI = '/usr/share/fonts/truetype/inter/InterDisplay-ExtraBold.ttf'
for y in ['/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', '/usr/share/fonts/truetype/inter/InterDisplay-ExtraBold.ttf']:
    if os.path.exists(y): YAZI = y
SAHNE = [  # ad, kurulum (JS), TR başlık, EN başlık
 ('baslik', None, 'Dede Korkut\'un destanına yola çık', 'Set out on Dede Korkut\'s epic'),
 ('oba', "kur('akOba', 6, 8, 'asagi')", 'Yoldaşın her adımda yanında', 'Your companion walks beside you'),
 ('savas', "kur('kayinOrmani', 9, 10, 'yukari'); T.savas({yabani:{id:'tulpar', lv:14}})", '114 yoldaş: Tulpar\'dan Malaklı\'ya', '114 companions, from Tulpar to Kangal'),
 ('kasgar', "kur('kasgar', 10, 12, 'asagi')", 'Ötüken\'den Kaşgar\'a', 'From Ötüken to Kashgar'),
 ('tamga', "kur('tamgaIc', 5, 6, 'yukari'); T.savas({egitici:{ad:'BASAT', kisi:'basat', tamga:true, takim:[['tepegoz', 22]]}})", 'Sekiz tamga beyini yen', 'Defeat the eight tamga beys'),
 ('basamak', "kur('basamak0', 4, -4, 'yukari')", '1923 basamaklı Korkut yolu', 'Climb the 1923-step road'),
]
ON = """() => {
window.kur = (h, x, y, yon) => { const T = window.__T, D = window.__D();
  D.takim = [T.yeniYoldas('bozboru', 24), T.yeniYoldas('tulpar', 22), T.yeniYoldas('kangal', 20), T.yeniYoldas('atmaca', 21)];
  D.ad = 'TEMÜR'; D.kisi = 'temur'; if (!T.HARITA[h]) throw new Error("harita yok: " + h); const K = T.HARITA[h].karo; D.harita = h; D.x = x; D.y = y < 0 ? K.length + y : y; D.yon = yon; Object.assign(D.bayrak, {bitig: true, bolum1: true, tamga1: true});
  window.__G.degistir(new T.Dunya()); };
}"""
def cek(pg, dil, cihaz):
    pg.add_init_script(f"localStorage.setItem('tamga-yolu-dil','{dil}'); localStorage.setItem('tamga-yolu-rehber', JSON.stringify({{gor:{{}},kapali:true}})); window.__TAM_TEST=0;")
    pg.goto('file://' + KOK + '/dist/index.html'); pg.wait_for_timeout(1500)
    def bas(k, n=1):
        for _ in range(n): pg.keyboard.down(k); pg.wait_for_timeout(60); pg.keyboard.up(k); pg.wait_for_timeout(250)
    if dil == 'en': bas('ArrowDown')
    bas('KeyZ'); pg.wait_for_timeout(1200)
    cikti = []
    for ad, kurulum, tr, en in SAHNE:
        if kurulum:
            if ad == 'oba': bas('KeyZ'); pg.wait_for_timeout(1200)  # yeni oyun → D hazır
            pg.evaluate(ON); pg.evaluate("() => { const T = window.__T; " + kurulum + " }"); pg.wait_for_timeout({'savas': 4700, 'tamga': 1300}.get(ad, 2200))
        yol = f'/tmp/ss/{dil}-{cihaz}-{ad}.png'; pg.screenshot(path=yol); cikti.append((yol, tr if dil == 'tr' else en))
    return cikti
def bezle(yol, baslik, W, H, hedef):
    zem = Image.new('RGB', (W, H), (18, 13, 8)); d = ImageDraw.Draw(zem)
    for y in range(H):
        t = y / H; d.line([(0, y), (W, y)], fill=(int(11 + 25 * t), int(26 - 8 * t), int(51 - 40 * t)))
    ust = int(H * 0.15); f = ImageFont.truetype(YAZI, int(W * 0.062))
    sat = []; s = ''
    for k in baslik.split():
        if d.textlength((s + ' ' + k).strip(), font=f) > W * 0.86: sat.append(s); s = k
        else: s = (s + ' ' + k).strip()
    sat.append(s)
    yy = ust / 2 - len(sat) * f.size * 0.6
    for s in sat:
        w = d.textlength(s, font=f); d.text(((W - w) / 2 + 4, yy + 4), s, font=f, fill=(26, 18, 10)); d.text(((W - w) / 2, yy), s, font=f, fill=(246, 211, 122)); yy += f.size * 1.2
    im = Image.open(yol).convert('RGB'); o = (H - ust - int(H * 0.025)) / im.height; im = im.resize((int(im.width * o), int(im.height * o)), Image.LANCZOS)
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], radius=int(W * 0.05), fill=255)
    zem.paste(im, ((W - im.width) // 2, ust), m); zem.save(hedef)
os.makedirs('/tmp/ss', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for dil in ['tr', 'en']:
        os.makedirs(f'{KOK}/store/screenshots-ios/{dil}', exist_ok=True)
        for cihaz, vp, dpr, (W, H) in [('iphone', (430, 932), 3, (1290, 2796)), ('ipad', (1024, 1366), 2, (2048, 2732))]:
            c = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=dpr, is_mobile=True, has_touch=True)
            pg = c.new_page(); hata = []; pg.on('pageerror', lambda e: hata.append(str(e)))
            for i, (yol, bas_) in enumerate(cek(pg, dil, cihaz), 1):
                bezle(yol, bas_, W, H, f'{KOK}/store/screenshots-ios/{dil}/{cihaz}-{i}.png')
            if hata: print(dil, cihaz, 'HATA', hata[:3])
            c.close()
    b.close()
print('bitti')
