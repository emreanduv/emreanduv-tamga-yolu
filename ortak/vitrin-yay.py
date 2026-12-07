# vitrin.js'i bütün Mr. Anduv! repolarına birebir kopyalar, sayfaya ekler ve Vitrin.kur(...) satırını koyar.
# Tekrar çalıştırmak zararsız: dosya yenilenir, etiket ve kurulum satırı bir kez eklenir.
# Kullanım: python3 ortak/vitrin-yay.py [/home/claude]
import os, re, shutil, sys
KOK = sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
KAYNAK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vitrin.js')
BUYUK = "yazi: { tr: { dugme: 'OYUNLARIMIZ', satir: 'DİĞER OYUNLARIMIZ', git: 'GÖZ AT' }, en: { dugme: 'OUR GAMES', satir: 'MORE OF OUR GAMES', git: 'BROWSE' } }"
# repo, web kökü (vitrin.js buraya), sayfa, kurulum dosyası (None: sayfaya satır içi), kur seçenekleri
HEDEF = [
  ('malazgirt-akincilari', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'malazgirt', dil: () => (window.DIL && DIL.lang) || 'tr', menuDugmesi: '#bShare', ayarSatiri: '#setShare', renk: { zemin: '#1d1610', yazi: '#f3e6c8', vurgu: '#d9a441' }"),
  ('kaptan-mecit', 'www', 'www/index.html', None,
   "urun: 'kaptanmecit', dil: () => { try { return localStorage.getItem('km.dil') === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, menuDugmesi: '#dilDon', renk: { zemin: '#0f1a13', yazi: '#f3ead6', vurgu: '#ffcf4a' }"),
  ('kaptan-mecit', 'www/klasik', 'www/klasik/index.html', 'www/klasik/bildirim-paket.js',
   "urun: 'kaptanmecit', dil: () => window.KM_DIL === 'en' ? 'en' : 'tr', menuDugmesi: '.row [data-act=\"paylas\"]', ayarSatiri: '.card [data-act=\"paylas\"]', " + BUYUK + ", renk: { zemin: '#0f1a13', yazi: '#f3ead6', vurgu: '#ffcf4a' }"),
  ('kurt-yolu', 'public', 'index.html', 'public/bildirim-paket.js',
   "urun: 'kurtyolu', dil: () => (window.DIL && DIL.kod) || 'tr', ayarSatiri: '[data-a=\"paylas\"]', renk: { zemin: '#1a1814', yazi: '#efe6d2', vurgu: '#c8963e' }"),
  ('emreanduv-tamga-yolu', 'public', 'index.html', 'public/bildirim-paket.js',
   "urun: 'tamgayolu', dil: () => { try { return localStorage.getItem('tamga-yolu-dil') === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, renk: { zemin: '#1a1612', yazi: '#f1e6cf', vurgu: '#d4a24c' }"),
  ('tulpar', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'tulpar', dil: () => { try { return (JSON.parse(localStorage.getItem('tulpar_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, menuDugmesi: '#bSet', ayarSatiri: '#setHelp', renk: { zemin: '#1d1830', yazi: '#f8f4ea', vurgu: '#f0c048' }"),
  ('emreanduv-gokalp', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'gokalp', dil: () => { try { return (JSON.parse(localStorage.getItem('gokalp_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, menuDugmesi: '#bSet', ayarSatiri: '#setHelp', renk: { zemin: '#12142a', yazi: '#eef0ff', vurgu: '#8fb4ff' }"),
  ('legend-heads', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'legendheads', dil: () => (window.DIL && DIL.kod) || 'tr', menuDugmesi: '#shareBtn', ayarSatiri: '#aKum', renk: { zemin: '#14202a', yazi: '#f4f1e6', vurgu: '#ffc93c' }"),
  ('topcular', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'topcular', dil: () => (window.DIL && DIL.kod) || 'tr', menuDugmesi: '#shareBtn', ayarSatiri: '#aKum', renk: { zemin: '#1e1712', yazi: '#f5ecd8', vurgu: '#e0a23a' }"),
  ('hisar-kara-gece', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'hisar', dil: () => (window.DIL && DIL.kod) || 'tr', menuDugmesi: '#bShare', renk: { zemin: '#14121c', yazi: '#f0e8d8', vurgu: '#e0a64a' }"),
  ('kirmizi-yali', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'kirmiziyali', dil: () => (window.DIL && DIL.kod) || 'tr', menuDugmesi: '#onerBtn', ayarSatiri: '[data-a=\"oner\"]', renk: { zemin: '#1a0f12', yazi: '#f3e6e0', vurgu: '#c8453a' }"),
  ('yokus-yolu', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'yokusyolu', dil: () => document.documentElement.lang === 'en' ? 'en' : 'tr', ayarSatiri: '#sShare', renk: { zemin: '#1b1d22', yazi: '#f4f1ea', vurgu: '#f0b43a' }"),
  ('kervan-yolu', 'www', 'www/index.html', None,
   "urun: 'kervanyolu', dil: () => { try { return SAVE.lang === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, ayarSatiri: '#sShare', renk: { zemin: '#16201b', yazi: '#e8efe6', vurgu: '#f2b632' }"),
  ('demir-kagni', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'demirkagni', dil: () => { try { return lang === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, ayarSatiri: '#setHelp', renk: { zemin: '#1c1611', yazi: '#f2e8d6', vurgu: '#d39a3c' }"),
  ('yel-kanadi', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'yelkanadi', dil: () => { try { return lang === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } }, renk: { zemin: '#0f1a24', yazi: '#eaf6f6', vurgu: '#3fd0c9' }"),
  ('nutuk-akisi', 'www', 'www/index.html', None,
   "urun: 'nutuk', dil: () => document.documentElement.lang === 'en' ? 'en' : 'tr', menuDugmesi: '.rh-ana [data-rh=\"oner\"]', ayarSatiri: '.ay-sat[data-rh=\"oner\"]', renk: { zemin: '#101c33', yazi: '#fbf7ef', vurgu: '#e0b04a' }"),
  ('yasam-rehberi', 'www', 'www/index.html', None,
   "urun: 'yasamrehberi', dil: () => document.documentElement.lang === 'en' ? 'en' : 'tr', ayarSatiri: '.rows [data-act=\"rh-oner\"]', renk: { zemin: '#1e2226', yazi: '#efe8d4', vurgu: '#c9a227' }"),
  # CBM: kaptan-mecit reposunun champion-4 dalı (git worktree add ../cbm origin/champion-4); düğme ve Ayarlar satırı index.html şablonunda
  ('cbm', 'www', 'www/index.html', 'www/bildirim-paket.js',
   "urun: 'cbm', dil: () => document.documentElement.lang === 'en' ? 'en' : 'tr', renk: { zemin: '#10171f', yazi: '#eef2f6', vurgu: '#e8b84a' }"),
]
ISARET = '/* Vitrin (P06): Diğer oyunlarımız */'

def oku(p): return open(p, encoding='utf-8').read()
def yaz(p, s): open(p, 'w', encoding='utf-8').write(s)

for repo, web, sayfa, paket, secenek in HEDEF:
    r = os.path.join(KOK, repo)
    if not os.path.isdir(r): print('YOK', repo); continue
    shutil.copyfile(KAYNAK, os.path.join(r, web, 'vitrin.js'))
    sp = os.path.join(r, sayfa); s = oku(sp)
    # sayfadan web köküne göre yol (Vite: index.html kökte, public/ dosyaları köke kopyalanır)
    yol = 'vitrin.js'
    kur = ISARET + ' Vitrin.kur({ ' + secenek + ' });'
    if not re.search(r'src="(\./)?vitrin\.js"', s):
        m = re.search(r'<script[^>]+bildirim-paket\.js[^>]*></script>', s)
        if m and './bildirim-paket' in m.group(0): yol = './vitrin.js'
        etiket = '<script src="%s"></script>' % yol
        if m: s = s[:m.start()] + etiket + s[m.start():]
        else:
            i = s.rfind('</body>'); assert i > 0, sp
            s = s[:i] + etiket + '\n' + s[i:]
    if paket is None:
        s = re.sub(r'<script>(if \(window\.Vitrin\) )?' + re.escape(ISARET) + r'.*?</script>\n?', '', s)
        i = s.rfind('</body>')
        s = s[:i] + '<script>if (window.Vitrin) ' + kur + '</script>\n' + s[i:]
    yaz(sp, s)
    if paket:
        pp = os.path.join(r, paket); ps = oku(pp)
        ps = re.sub(r'\n?(if \(window\.Vitrin\)\s*)*' + re.escape(ISARET) + r'.*\n?', '\n', ps).rstrip() + '\n' + 'if (window.Vitrin) ' + kur + '\n'
        yaz(pp, ps)
    print('tamam', repo, web)
