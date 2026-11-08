# Haritaları tarayıcıda doğrular ve ekran görüntüsü alır
import sys, json
from playwright.sync_api import sync_playwright
YUR = set(list('.,":bzkexMgLUfnIq'))
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 400, 'height': 860})
    hatalar = []
    pg.on('pageerror', lambda e: hatalar.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and hatalar.append(m.text))
    pg.goto('file:///home/claude/tamga-yolu/dist/index.html')
    pg.wait_for_timeout(1500)
    pg.screenshot(path='/tmp/baslik.png')
    H = pg.evaluate('''() => { const o = {}; for (const [k, h] of Object.entries(window.__T.HARITA)) o[k] = { karo: h.karo, binalar: h.binalar || [], gecis: h.gecis || [], kisiler: (h.kisiler||[]).map(x=>({id:x.id,x:x.x,y:x.y})), tabela: Object.keys(h.tabela||{}), esyalar: h.esyalar||[] }; return o; }''')
    OL = {'yurt': [5,3], 'otag': [7,4], 'sifa': [5,4], 'bedesten': [5,3], 'tamga': [7,4], 'ev': [5,3], 'otaci': [5,4], 'pazar': [5,3], 'kurgan': [7,4], 'kale': [7,5], 'kumbet': [3,3]}
    def t(m, x, y):
        k = H[m]['karo']
        if y < 0 or y >= len(k) or x < 0 or x >= len(k[0]): return '?'
        return k[y][x]
    for m, h in H.items():
        w = len(h['karo'][0])
        for i, r in enumerate(h['karo']):
            if len(r) != w: print(f'{m}: satır {i} uzunluğu {len(r)} != {w}')
        blok = set()
        for bn in h['binalar']:
            bw, bh = OL[bn['tur']]
            for j in range(bh):
                for i in range(bw):
                    if t(m, bn['x']+i, bn['y']+j) not in YUR: print(f"{m}: bina {bn['tur']} altında yürünmez karo {t(m,bn['x']+i,bn['y']+j)} @{bn['x']+i},{bn['y']+j}")
                    blok.add((bn['x']+i, bn['y']+j))
            kx, ky = bn['x'] + bw//2, bn['y'] + bh - 1
            if t(m, kx, ky+1) not in YUR: print(f'{m}: kapı önü yürünmez @{kx},{ky+1}')
            if t(bn['hedef'], bn['hx'], bn['hy']) not in YUR: print(f"{m}: kapı hedefi yürünmez {bn['hedef']} {bn['hx']},{bn['hy']}")
            if t(bn['hedef'], bn['hx'], bn['hy']+1) != 'e': print(f"{m}: hedefin altında çıkış yok {bn['hedef']}")
        for g in h['gecis']:
            if t(m, g['x'], g['y']) not in YUR: print(f"{m}: geçiş karosu yürünmez @{g['x']},{g['y']}")
            hx = g.get('hx', g['x'])
            if t(g['hedef'], hx, g['hy']) not in YUR: print(f"{m}: geçiş hedefi yürünmez {g['hedef']} {hx},{g['hy']} = {t(g['hedef'],hx,g['hy'])}")
        for k in h['kisiler']:
            if t(m, k['x'], k['y']) not in YUR or (k['x'],k['y']) in blok: print(f"{m}: kişi {k['id']} yürünmez yerde {t(m,k['x'],k['y'])}")
        for tb in h['tabela']:
            x, y = map(int, tb.split(','))
            if t(m, x, y) not in 'TY': print(f'{m}: tabela {tb} T değil')
        for e in h['esyalar']:
            if t(m, e['x'], e['y']) not in YUR: print(f"{m}: eşya {e['id']} yürünmez yerde")
    print('hatalar:', hatalar)
    b.close()
