#!/usr/bin/env python3
"""gozcu-duzelt.py — G155: ortak çekirdeklerin (ses-ayar, grafik-ayar, bildirim-ortak) Ayarlar satırı yazısını
değişmediği halde yeniden yazıp kendi MutationObserver'ını tetiklemesini (boşta saniyede ~60 tur) bir reponun bütün
kopyalarında düzeltir. Kullanım: python3 ortak/gozcu-duzelt.py <repo kökü>"""
import os, subprocess, sys
YAMALAR = [
  ("      if (x.tek) x.d.textContent = T(x.k) + ': ' + s; else { x.d.textContent = s; if (x.y) x.y.textContent = T(x.k); }",
   "      // v1.1 (21 Ara 2026, G155): yazı değişmediyse dokunulmaz; yoksa kendi gözcüsünü tetikleyip saniyede ~60 kez döner\n      var yaz = function (el, v) { if (el && el.textContent !== v) el.textContent = v; };\n      if (x.tek) yaz(x.d, T(x.k) + ': ' + s); else { yaz(x.d, s); yaz(x.y, T(x.k)); }"),
  ("      if (x.tek) x.d.textContent = etiket(); else { x.d.textContent = deger(); if (x.y) x.y.textContent = T('baslik'); }",
   "      // v1.1: yazı değişmediyse dokunulmaz (aksi halde kendi gözcüsünü tetikleyip boşuna döner)\n      var yaz = function (el, v) { if (el && el.textContent !== v) el.textContent = v; };\n      if (x.tek) yaz(x.d, etiket()); else { yaz(x.d, deger()); yaz(x.y, T('baslik')); }"),
  ("satirlar.forEach(function (x) { if (x.tek) x.d.textContent = T('satir') + ': ' + yazAcKap(); else { x.d.textContent = yazAcKap(); if (x.y) x.y.textContent = T('satir'); } });",
   "var yaz = function (el, v) { if (el && el.textContent !== v) el.textContent = v; };   // G155: değişmediyse dokunma (gözcü döngüsü)\n    satirlar.forEach(function (x) { if (x.tek) yaz(x.d, T('satir') + ': ' + yazAcKap()); else { yaz(x.d, yazAcKap()); yaz(x.y, T('satir')); } });"),
]
kok = os.path.abspath(sys.argv[1]); n = 0
dosyalar = subprocess.run(['git', 'ls-files', '*.js'], cwd=kok, capture_output=True, text=True).stdout.split()
for f in dosyalar:
    if os.path.basename(f) not in ('ses-ayar.js', 'grafik-ayar.js', 'bildirim-ortak.js'): continue
    p = os.path.join(kok, f); s = open(p, encoding='utf-8').read(); y = s
    for a, b in YAMALAR: y = y.replace(a, b)
    if y != s: open(p, 'w', encoding='utf-8').write(y); n += 1; print('düzeltildi:', f)
print(n, 'dosya')
