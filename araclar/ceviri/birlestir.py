# kaynak.json (cikar.py çıktısı) + en*.txt ("sıra|çeviri") + ekstra.json → src/dil-en.json
import json, glob, os, re
B = os.path.dirname(os.path.abspath(__file__))
l = json.load(open(f'{B}/kaynak.json'))
m = {}
for f in sorted(glob.glob(f'{B}/en[0-9].txt')):
    for line in open(f, encoding='utf-8'):
        line = line.rstrip('\n')
        if not line.strip(): continue
        i, t = line.split('|', 1)
        m[l[int(i)]] = t.replace('⏏', '⏎').replace('⏎', '\n')
m.update(json.load(open(f'{B}/ekstra.json')))
m.pop('Bir Mr. Anduv! yapımıdır.', None); m.pop('YOLU', None)
json.dump(m, open(f'{B}/../../src/dil-en.json', 'w'), ensure_ascii=False, indent=0)
print(len(m), 'çeviri')
