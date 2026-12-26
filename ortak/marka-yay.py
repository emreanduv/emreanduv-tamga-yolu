#!/usr/bin/env python3
"""Marka denetimini (G167) bir repoya kurar: araclar/marka-denetimi.py + araclar/YASAK-ADLAR.txt (birebir kopya),
CLAUDE.md'ye kural bölümü, araclar/yayin-kontrol*.sh'e kanca (son '[ $hata -eq 0 ]' satırından önce).
Kullanım: python3 ortak/marka-yay.py <repo kökü> [...]"""
import os, re, shutil, sys
B = os.path.dirname(os.path.abspath(__file__))
KANCA = ('# Marka denetimi (HUKUK 6, G167; Emre, 24 Aralık 2026): başka oyun/marka adı ve "X hissi" yok. Bulgu ya da araç hatası derlemeyi durdurur.\n'
         '_MD=$(mktemp 2>/dev/null || echo marka-denetimi.txt); if python3 "$(dirname "$0")/marka-denetimi.py" --liste "$(dirname "$0")/YASAK-ADLAR.txt" . >"$_MD" 2>&1; then echo "✓ marka denetimi (G167)"; '
         'else tail -25 "$_MD"; echo "::error::Başka oyun/marka adı var ya da denetim çalışmadı (araclar/marka-denetimi.py)"; exit 1; fi\n')
for kok in sys.argv[1:]:
    a = os.path.join(kok, "araclar"); os.makedirs(a, exist_ok=True)
    shutil.copy(os.path.join(B, "marka-denetimi.py"), os.path.join(a, "marka-denetimi.py"))
    shutil.copy(os.path.join(B, "..", "evren", "YASAK-ADLAR.txt"), os.path.join(a, "YASAK-ADLAR.txt"))
    c = os.path.join(kok, "CLAUDE.md")
    if os.path.exists(c) and "G167" not in open(c, encoding="utf-8").read():
        open(c, "a", encoding="utf-8").write(open(os.path.join(B, "marka-kurali.md"), encoding="utf-8").read())
    for ad in sorted(os.listdir(a)):
        if not re.match(r"yayin-kontrol.*\.sh$", ad):
            continue
        p = os.path.join(a, ad); s = open(p, encoding="utf-8").read()
        L = s.split("\n")
        eski = [k for k, x in enumerate(L) if "marka-denetimi.py" in x]
        if eski:   # eski kanca (hata=1; HATA=1, derlemeyi durdurmuyordu) yenisiyle değişir, yeri korunur
            i = eski[0] - (1 if eski[0] > 0 and L[eski[0] - 1].startswith("# Marka denetimi") else 0)
            del L[i:eski[-1] + 1]
            L.insert(i, KANCA.rstrip("\n"))
            open(p, "w", encoding="utf-8").write("\n".join(L))
            print(f"{kok}: kanca yenilendi → {ad} (satır {i+1})")
            continue
        i = max((k for k, x in enumerate(L) if re.match(r"\s*\[\s*\"?\$\{?(hata|HATA)\}?\"?\s*(-eq|=|==)\s*0\s*\]", x)), default=None)
        if i is None:
            i = max((k for k, x in enumerate(L) if re.match(r"\s*exit\b", x) or "Yayın kontrol" in x), default=len(L))
        L.insert(i, KANCA.rstrip("\n"))
        open(p, "w", encoding="utf-8").write("\n".join(L))
        print(f"{kok}: kanca → {ad} (satır {i+1})")
    # Elle başlatılan Play yüklemesi de sürüm notunu bu checkout'tan okur: yüklemeden önce denetim (ChatGPT incelemesi, yokus-yolu #8)
    w = os.path.join(kok, ".github", "workflows", "play-yukle.yml")
    if os.path.exists(w):
        s = open(w, encoding="utf-8").read()
        if "marka-denetimi.py" not in s:
            L = s.split("\n")
            k = next((j for j, x in enumerate(L) if "actions/checkout@" in x), None)
            if k is not None:
                ic = L[k][:len(L[k]) - len(L[k].lstrip())]
                j = k + 1
                while j < len(L) and L[j].strip() and not L[j].lstrip().startswith("- "):
                    j += 1
                L[j:j] = [f"{ic}- name: Marka denetimi (sürüm notu dahil; G167)",
                          f"{ic}  run: python3 araclar/marka-denetimi.py ."]
                open(w, "w", encoding="utf-8").write("\n".join(L))
                print(f"{kok}: denetim adımı → play-yukle.yml (satır {j+1})")
            else:
                print(f"{kok}: uyarı: play-yukle.yml'de checkout bulunamadı")
