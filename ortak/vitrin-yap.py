# vitrin.js'e simgeleri gömer (ortak/vitrin-ikon/<anahtar>.jpg, 128 px). Tekrar çalıştırmak zararsız.
# Sonra: python3 ortak/vitrin-yay.py ile bütün repolara birebir kopyalanır.
import base64, json, os, re
B = os.path.dirname(os.path.abspath(__file__))
p = os.path.join(B, 'vitrin.js'); s = open(p, encoding='utf-8').read()
anahtar = re.findall(r"\{ k: '([a-z]+)'", s)
ik = {}
for k in anahtar:
    f = os.path.join(B, 'vitrin-ikon', k + '.jpg')
    if not os.path.exists(f): raise SystemExit('simge yok: ' + f)
    ik[k] = 'data:image/jpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
s2 = re.sub(r'/\*IKON\*/.*?/\*IKON\*/', lambda m: '/*IKON*/' + json.dumps(ik, separators=(',', ':')) + '/*IKON*/', s, flags=re.S)
open(p, 'w', encoding='utf-8').write(s2)
print(len(anahtar), 'ürün,', len(s2) // 1024, 'KB')
