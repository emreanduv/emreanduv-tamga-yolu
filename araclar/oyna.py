# Otomatik oynanış testi: tuşlara basar, durum okur, ekran görüntüsü alır
import sys, json, time
from playwright.sync_api import sync_playwright
p = sync_playwright().start()
b = p.chromium.launch()
pg = b.new_page(viewport={'width': 400, 'height': 860})
hatalar = []
pg.on('pageerror', lambda e: hatalar.append(str(e)))
pg.on('console', lambda m: m.type == 'error' and hatalar.append(m.text))
pg.goto('file:///home/claude/tamga-yolu/dist/index.html')
pg.wait_for_timeout(1200)
def bas(k, n=1, ara=120):
    for _ in range(n):
        pg.keyboard.down(k); pg.wait_for_timeout(50); pg.keyboard.up(k); pg.wait_for_timeout(ara)
def tut(k, ms):
    pg.keyboard.down(k); pg.wait_for_timeout(ms); pg.keyboard.up(k); pg.wait_for_timeout(80)
def d(): return pg.evaluate('() => { const d = window.__D(); return {h: d.harita, x: d.x, y: d.y, yon: d.yon, takim: d.takim.map(m => [m.id, m.lv, m.can, m.maxCan]), b: d.bayrak, heybe: d.heybe, akce: d.akce, ust: window.__G.ust() && window.__G.ust().constructor.name, sahne: window.__G.sahneler.length} }')
def foto(ad): pg.screenshot(path=f'/tmp/{ad}.png', clip={'x': 10, 'y': 10, 'width': 380, 'height': 360})
def yuru(yon, adim):
    for _ in range(adim):
        tut(yon, 260)
def adim(yon):
    k = {'yukari':'ArrowUp','asagi':'ArrowDown','sol':'ArrowLeft','sag':'ArrowRight'}[yon]
    o = d(); pg.keyboard.down(k)
    for _ in range(40):
        pg.wait_for_timeout(16); n = d()
        if (n['x'], n['y'], n['h']) != (o['x'], o['y'], o['h']): break
    pg.keyboard.up(k); pg.wait_for_timeout(260)
def git(yon, n):
    for _ in range(n): adim(yon)
def don(yon):
    k = {'yukari':'ArrowUp','asagi':'ArrowDown','sol':'ArrowLeft','sag':'ArrowRight'}[yon]
    pg.keyboard.down(k); pg.wait_for_timeout(40); pg.keyboard.up(k); pg.wait_for_timeout(150)
