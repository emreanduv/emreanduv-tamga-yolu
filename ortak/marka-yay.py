#!/usr/bin/env python3
"""Marka denetimini (G162) bir repoya kurar: araclar/marka-denetimi.py + araclar/YASAK-ADLAR.txt (birebir kopya),
CLAUDE.md'ye kural bölümü, araclar/yayin-kontrol*.sh'e kanca (son '[ $hata -eq 0 ]' satırından önce).
Kullanım: python3 ortak/marka-yay.py <repo kökü> [...]"""
import os, re, shutil, sys
B = os.path.dirname(os.path.abspath(__file__))
KANCA = ('# Marka denetimi (HUKUK 6, G162; Emre, 24 Aralık 2026): başka oyun/marka adı ve "X hissi" yok\n'
         'if python3 "$(dirname "$0")/marka-denetimi.py" --liste "$(dirname "$0")/YASAK-ADLAR.txt" . >/tmp/marka-denetimi.txt 2>&1; then echo "✓ marka denetimi (G162)"; '
         'else tail -25 /tmp/marka-denetimi.txt; echo "::error::Başka oyun/marka adı var (araclar/marka-denetimi.py)"; hata=1; HATA=1; fi\n')
for kok in sys.argv[1:]:
    a = os.path.join(kok, "araclar"); os.makedirs(a, exist_ok=True)
    shutil.copy(os.path.join(B, "marka-denetimi.py"), os.path.join(a, "marka-denetimi.py"))
    shutil.copy(os.path.join(B, "..", "evren", "YASAK-ADLAR.txt"), os.path.join(a, "YASAK-ADLAR.txt"))
    c = os.path.join(kok, "CLAUDE.md")
    if os.path.exists(c) and "G162" not in open(c, encoding="utf-8").read():
        open(c, "a", encoding="utf-8").write(open(os.path.join(B, "marka-kurali.md"), encoding="utf-8").read())
    for ad in sorted(os.listdir(a)):
        if not re.match(r"yayin-kontrol.*\.sh$", ad):
            continue
        p = os.path.join(a, ad); s = open(p, encoding="utf-8").read()
        if "marka-denetimi" in s:
            continue
        L = s.split("\n")
        i = max((k for k, x in enumerate(L) if re.match(r"\s*\[\s*\"?\$\{?(hata|HATA)\}?\"?\s*(-eq|=|==)\s*0\s*\]", x)), default=None)
        if i is None:
            i = max((k for k, x in enumerate(L) if re.match(r"\s*exit\b", x) or "Yayın kontrol" in x), default=len(L))
        L.insert(i, KANCA.rstrip("\n"))
        open(p, "w", encoding="utf-8").write("\n".join(L))
        print(f"{kok}: kanca → {ad} (satır {i+1})")
