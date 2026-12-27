#!/usr/bin/env python3
"""Quest paketi ve yüklemesi için ortak kapı. Kayıt: ortak/quest-onay.json. Tutmayan ilk şartta çıkış 1.

  quest-denet.py paket  <kunye.json>                      paketlerken: imza, sürüm kodu, commit
  quest-denet.py yukle  <kunye.json> <kanal> <yuklenen>   yüklerken: üsttekiler + yazılı onay; uygulama kimliğini yazar

kunye.json: {paket, surum, kod, commit, imza, apk_sha256}, APK'nın kendisinden okunur (commit hariç).
yuklenen: depoda "Meta'ya gönderildi" işareti taşıyan sürüm kodları, virgülle (boş olabilir).
"""
import datetime, json, os, re, sys

KAYIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "quest-onay.json")
KANALLAR = ("ALPHA", "BETA", "RC", "LIVE")


class Dur(Exception):
    pass


def ortak(kayit, k, yuklenen=()):
    s = kayit.get(k["paket"])
    if not isinstance(s, dict):
        raise Dur(f"{k['paket']} quest-onay.json'da yok")
    if not re.fullmatch(r"[0-9a-f]{64}", s.get("imza") or ""):
        raise Dur(f"{k['paket']} için kayıtlı imza izi yok; önce quest-onay.json'a yazılmalı (paketin imzası {k['imza']})")
    if k["imza"] != s["imza"]:
        raise Dur(f"İmza anahtarı yayındakinden farklı: {k['imza']}, beklenen {s['imza']}")
    if not isinstance(s.get("son_kod"), int):
        raise Dur("Kayıtta son_kod yok")
    son = max([s["son_kod"], *yuklenen])
    if int(k["kod"]) <= son:
        raise Dur(f"Sürüm kodu {k['kod']}, son yüklenen {son}; daha büyük olmalı")
    if not re.fullmatch(r"[0-9a-f]{40}", k.get("commit") or ""):
        raise Dur("Paketin kaynağı 40 haneli bir commit değil")
    return s


def yukle(kayit, k, kanal, yuklenen=()):
    if kanal not in KANALLAR:
        raise Dur(f"Kanal yanlış: {kanal}")
    s = ortak(kayit, k, yuklenen)
    if not re.fullmatch(r"[0-9]{10,20}", s.get("uygulama") or ""):
        raise Dur("Kayıtta Meta uygulama kimliği yok ya da yanlış")
    if kanal != "ALPHA":
        o = s.get("onay")
        if not isinstance(o, dict):
            raise Dur(f"{kanal} için Emre'nin yazılı onayı kayıtta yok")
        for alan in ("surum", "kod", "commit", "apk_sha256"):
            if str(o.get(alan)) != str(k[alan]):
                raise Dur(f"Onaylanan {alan} {o.get(alan)}, paketteki {k[alan]}")
        if not isinstance(o.get("kanallar"), list) or kanal not in o["kanallar"]:
            raise Dur(f"Onay {kanal} kanalını kapsamıyor")
        try:
            datetime.date.fromisoformat(o.get("tarih") or "")
        except (TypeError, ValueError):
            raise Dur("Onayın tarihi yok")
        if not str(o.get("soz") or "").strip():
            raise Dur("Onayda Emre'nin sözü yok")
    return s["uygulama"]


def main(a):
    with open(KAYIT, encoding="utf-8") as f:
        kayit = json.load(f)
    with open(a[1], encoding="utf-8") as f:
        k = json.load(f)
    if a[0] == "paket" and len(a) == 2:
        ortak(kayit, k)
    elif a[0] == "yukle" and len(a) == 4:
        print(yukle(kayit, k, a[2], [int(x) for x in a[3].split(",") if x]))
    else:
        raise Dur("Kullanım: quest-denet.py paket <kunye> | yukle <kunye> <kanal> <yuklenen>")


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except (Dur, OSError, KeyError, IndexError, ValueError) as h:
        print(f"::error::{h}", file=sys.stderr)
        sys.exit(1)
