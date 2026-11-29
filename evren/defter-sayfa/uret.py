# evren/GELISIM.md → telefonda okunur takip sayfası (gelisim.html). Kullanım: python3 uret.py GELISIM.md cikti.html
import sys, re, html, json
md = open(sys.argv[1], encoding='utf-8').read()
def tablo(baslik):
    i = md.index(baslik); satir = md[i:].split('\n')
    rows = [l for l in satir[1:] if l.startswith('|')]
    out = []
    for l in rows:
        c = [x.strip() for x in l.strip('|').split('|')]
        if set(''.join(c)) <= set('-: '): continue
        out.append(c)
    return out
urun = tablo('## Ürünler')[1:]
iyi = {r[0]: (r + ['', '', '', ''])[:max(4, len(r))] for r in tablo('## İyileştirmeler' if '## İyileştirmeler' in md else '## İşler')[1:]}
mat = tablo('## Durum matrisi')
bas = mat[0][1:]; mat = mat[1:]
notlar = md[md.index('## Notlar'):].split('\n')[1:]
notlar = [n[2:] for n in notlar if n.startswith('- ')]
veri = {"urun": [[u[0], u[1]] for u in urun], "kol": bas,
        "satir": [[r[0].split(' ')[0], iyi.get(r[0].split(' ')[0], ['', ' '.join(r[0].split(' ')[1:]), '', ''])[1], iyi.get(r[0].split(' ')[0], ['', '', '', ''])[2], iyi.get(r[0].split(' ')[0], ['', '', '', ''])[3], r[1:]] for r in mat],
        "not": notlar}
for r in veri['satir']: r[1] = r[1].replace('`', '')
sablon = open(sys.argv[3], encoding='utf-8').read()
cikti = sablon.replace('/*VERI*/null', json.dumps(veri, ensure_ascii=False))
if 'Pazarlama Defteri' in md[:60]:   # aynı şablon, pazarlama başlığıyla
    cikti = cikti.replace('Mr. Anduv! Gelişim Defteri', 'Mr. Anduv! Pazarlama Defteri').replace('>Gelişim Defteri<', '>Pazarlama Defteri<')
    cikti = cikti.replace('Bütün Mr. Anduv! oyun ve uygulamalarında hangi iyileştirme uygulandı, hangisi bekliyor.', 'Panolar, mağaza sayfaları, çapraz tanıtım ve sosyal medya: her üründe ne yapıldı, ne bekliyor.')
    cikti = cikti.replace('>İyileştirme<', '>İş<').replace('bekleyen iyileştirme yok', 'bekleyen pazarlama işi yok')
open(sys.argv[2], 'w', encoding='utf-8').write(cikti)
print(len(veri['satir']), 'satır,', len(bas), 'ürün')
