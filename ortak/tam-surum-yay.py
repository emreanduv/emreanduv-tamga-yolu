# ortak/tam-surum.js'i kullanan bütün repolara birebir kopyalar (kurulum satırları her oyunun bildirim-paket.js'inde kalır).
# Kullanım: python3 ortak/tam-surum-yay.py [/home/claude]
# Yeni oyun: www/'ye kopyala, index.html'de vitrin.js'den önce <script src="tam-surum.js">, bildirim-paket.js sonuna TamSurum.kur({...}),
# bölüm sınırında: if (TamSurum.kilitVar()) { TamSurum.ac(devam, vazgec, true); return; }  ve package.json'a @capgo/native-purchases.
import os, shutil, sys
KOK = sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
KAYNAK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tam-surum.js')
HEDEF = [('emreanduv-gokalp', 'www'), ('legend-heads', 'www'), ('topcular', 'www'), ('hisar-kara-gece', 'www'), ('kirmizi-yali', 'www')]
for repo, web in HEDEF:
    d = os.path.join(KOK, repo, web)
    if not os.path.isdir(d): print('YOK', repo); continue
    shutil.copyfile(KAYNAK, os.path.join(d, 'tam-surum.js')); print('tamam', repo)
