#!/usr/bin/env python3
"""G152: ortak/grafik-ayar.js'i bir ürüne kurar (Emre, 21 Aralık 2026: Ayarlar'da Grafik Otomatik/Düşük/Orta/Yüksek).

Kullanım: python3 ortak/grafik-ayar-yay.py <repo kökü> [<repo kökü> ...]
 - ses-ayar.js yükleyen her HTML'in yanına grafik-ayar.js kopyalanır, betik etiketi ses-ayar.js'ten hemen sonra eklenir.
 - araclar/yayin-kontrol.sh'de G150 satırının altına G151 denetimi eklenir.
Oyunun kendi Ayarlar menüsü SesAyar satırlarıyla kuruluysa Grafik satırı kendiliğinden gelir; kendi menüsünü çizen
oyunda GrafikAyar.dongu()/etiket() ile satır elle eklenir.
"""
import os, re, sys, shutil

KAYNAK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grafik-ayar.js')
ATLA = {'node_modules', 'android', 'ios', 'dist', 'docs', 'unity', 'build', '.git', 'pardus', 'onizleme', 'electron'}
ETIKET = re.compile(r'(<script src="(\.?/?)ses-ayar\.js(\?[^"]*)?"></script>)')


def kur(kok):
    degisen = []
    for d, ds, fs in os.walk(kok):
        ds[:] = [x for x in ds if x not in ATLA]
        for f in fs:
            if not f.endswith('.html'):
                continue
            p = os.path.join(d, f)
            s = open(p, encoding='utf-8').read()
            if 'ses-ayar.js' not in s:
                continue
            hedef = os.path.join(d, 'grafik-ayar.js')
            if not os.path.exists(os.path.join(d, 'ses-ayar.js')) and os.path.exists(os.path.join(d, 'public', 'ses-ayar.js')):
                hedef = os.path.join(d, 'public', 'grafik-ayar.js')   # vite: public/ kökten sunulur
            shutil.copyfile(KAYNAK, hedef)
            degisen.append(hedef)
            if 'grafik-ayar.js' not in s:
                s2, n = ETIKET.subn(lambda m: m.group(1) + '<script src="' + m.group(2) + 'grafik-ayar.js"></script>', s, count=1)
                if n:
                    open(p, 'w', encoding='utf-8').write(s2)
                    degisen.append(p)
    yk = os.path.join(kok, 'araclar', 'yayin-kontrol.sh')
    if os.path.exists(yk):
        s = open(yk, encoding='utf-8').read()
        if 'G151' not in s:
            satirlar = s.split('\n')
            i = max([k for k, l in enumerate(satirlar) if 'ses-ayar.js' in l] or [-1])
            ek = ['# G152 (Emre, 21 Ara 2026): Ayarlar\'da Grafik: Otomatik / Düşük / Orta / Yüksek (ortak grafik-ayar.js)',
                  '_GK="$(git rev-parse --show-toplevel 2>/dev/null || echo .)"; if grep -rqs "grafik-ayar.js" --include=*.html --exclude-dir=node_modules "$_GK" && grep -rqs "window.GrafikAyar" --include=grafik-ayar.js --exclude-dir=node_modules "$_GK"; then echo "✓ grafik ayarı: Otomatik / Düşük / Orta / Yüksek (G152)"; else echo "::error::Grafik ayarı eksik (G152: grafik-ayar.js yüklenmiyor)"; exit 1; fi']
            if i >= 0:
                # çok satırlı if bloğunun ortasına girme: bloğun 'fi' satırına kadar ilerle
                if re.match(r'\s*if\b', satirlar[i]) and not re.search(r'\bfi\s*;?\s*$', satirlar[i]):
                    while i + 1 < len(satirlar) and not re.match(r'\s*fi\b', satirlar[i]):
                        i += 1
                satirlar[i + 1:i + 1] = ek
            else:
                son = len(satirlar) - 1
                while son > 0 and not satirlar[son].strip():
                    son -= 1
                satirlar[son:son] = ek
            open(yk, 'w', encoding='utf-8').write('\n'.join(satirlar))
            degisen.append(yk)
    return degisen


if __name__ == '__main__':
    for k in sys.argv[1:]:
        print(k, *kur(k), sep='\n  ')
