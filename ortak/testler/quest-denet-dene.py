#!/usr/bin/env python3
"""quest-denet.py'nin her şartı tek tek bozularak denenir. Ağ ve Meta gerekmez."""
import copy, importlib.util, os
y = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "quest-denet.py")
sp = importlib.util.spec_from_file_location("qd", y); qd = importlib.util.module_from_spec(sp); sp.loader.exec_module(qd)
C, I = "a" * 40, "b" * 64
KAYIT = {"p": {"uygulama": "1234567890123", "imza": I, "son_kod": 16, "onay": {
    "surum": "1.4.0", "kod": 17, "commit": C, "apk_sha256": "c" * 64, "kanallar": ["LIVE"], "tarih": "2027-01-05", "soz": "tamam"}}}
KUNYE = {"paket": "p", "surum": "1.4.0", "kod": 17, "commit": C, "imza": I, "apk_sha256": "c" * 64}
hata = 0


def dene(ad, gecmeli, kanal="LIVE", yuklenen=(), kunye={}, onay={}, **satir):
    global hata
    r, k = copy.deepcopy(KAYIT), {**KUNYE, **kunye}
    if onay is None: r["p"]["onay"] = None
    else: r["p"]["onay"].update(onay)
    r["p"].update(satir)
    try: qd.yukle(r, k, kanal, yuklenen); gecti, neden = True, ""
    except qd.Dur as h: gecti, neden = False, str(h)
    if gecti != gecmeli: hata += 1
    print("ok  " if gecti == gecmeli else "HATA", ad, "→", neden or "geçti")


dene("onaylı LIVE", True)
dene("onaysız ALPHA", True, "ALPHA", onay=None)
for kn in ("BETA", "RC", "LIVE"): dene("onaysız " + kn, False, kn, onay=None)
dene("onay yalnız LIVE için", False, "BETA")
dene("bilinmeyen kanal", False, "live")
dene("başka sürüm onaylı", False, onay={"surum": "1.3.9"})
dene("başka kod onaylı", False, onay={"kod": 18})
dene("başka commit onaylı", False, onay={"commit": "d" * 40})
dene("onaysız paket özeti", False, onay={"apk_sha256": None})
dene("künyede commit değiştirilmiş, paket başka", False, kunye={"apk_sha256": "f" * 64})
dene("onayda söz yok", False, onay={"soz": " "})
dene("onayda tarih yok", False, onay={"tarih": ""})
dene("başka anahtar", False, "ALPHA", kunye={"imza": "e" * 64})
dene("kayıtta imza yok", False, "ALPHA", imza="")
dene("kod eşit", False, "ALPHA", kunye={"kod": 16})
dene("kod küçük", False, "ALPHA", kunye={"kod": 1})
dene("kod depoda yüklenmiş", False, "ALPHA", yuklenen=[17])
dene("commit yerine dal adı", False, "ALPHA", kunye={"commit": "main"})
dene("commit yerine web adresi", False, "ALPHA", kunye={"commit": "https://ornek"})
dene("uygulama kimliği yok", False, "ALPHA", uygulama="")
dene("kayıtta olmayan paket", False, "ALPHA", kunye={"paket": "x"})
raise SystemExit(1 if hata else 0)
