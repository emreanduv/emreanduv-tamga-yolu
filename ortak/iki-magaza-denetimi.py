#!/usr/bin/env python3
"""İki mağaza denetimi (G135 "Mağazada her zaman en son güncel sürüm"; Emre, 24 Aralık 2026).

Ders: 23 Aralık gecesi 7 ürün App Store'a gönderildi, Android paketleri derlenmedi; Play'de CBM 4.28.5'te,
Kaptan Mecit 1.8.3'te kaldı, Emre Android'de eski sürümü oynadı ("hiçbir düzeltmemiz yansımamış").

Her ürün için main dalındaki son başarılı iOS derlemesinin zamanını, son başarılı Android derlemesinin
zamanıyla karşılaştırır. iOS 30 dakikadan daha yeniyse ürün KIRMIZI yazılır: Android paketi derlenip Play'e
yüklenmelidir. Sır gerekmez (repolar public); GH_TOKEN varsa hız sınırı için kullanılır.

Kullanım: python3 ortak/iki-magaza-denetimi.py [--rapor DOSYA]   (KIRMIZI varsa çıkış 1)
"""
import json, os, sys, urllib.request
from datetime import datetime, timedelta

SAHIP = "emreanduv"
# Derleme iş akışlarının adları (bütün repolarda aynı kalıp); dal: main
IOS = ("iOS (App Store Connect / TestFlight)", "iOS → App Store Connect (TestFlight)", "iOS → TestFlight")
ANDROID = ("Android (Google Play paketi)", "Android (Google Play / Meta Quest paketi)", "Google Play'e yükle",
           "Kervan Yolu (Google Play'e yükle)")
URUNLER = {r: (IOS, ANDROID) for r in [
    "kaptan-mecit", "malazgirt-akincilari", "kervan-yolu", "kurt-yolu", "tulpar", "yasam-rehberi",
    "emreanduv-tamga-yolu", "yokus-yolu", "yel-kanadi", "donen-sofra", "nutuk-akisi", "kirmizi-yali",
    "legend-heads", "topcular", "hisar-kara-gece", "demir-kagni"]}
# Champion Battle Manager aynı depoda (kaptan-mecit); iş akışları main'de koşar, champion-4'ü derler
CBM = ("kaptan-mecit", ("Champion Battle Manager iOS (TestFlight)",), ("Champion Battle Manager Android (Google Play paketi)",))
PAY = timedelta(minutes=30)


def api(yol):
    r = urllib.request.Request("https://api.github.com" + yol, headers={"Accept": "application/vnd.github+json"})
    if os.environ.get("GH_TOKEN"):
        r.add_header("Authorization", "Bearer " + os.environ["GH_TOKEN"])
    with urllib.request.urlopen(r, timeout=30) as y:
        return json.load(y)


def son(repo, adlar):
    for sayfa in (1, 2, 3):
        d = api(f"/repos/{SAHIP}/{repo}/actions/runs?per_page=100&page={sayfa}&status=success&branch=main")
        for k in d.get("workflow_runs", []):
            if k.get("name", "") in adlar:
                return datetime.fromisoformat(k["created_at"].replace("Z", "+00:00"))
        if len(d.get("workflow_runs", [])) < 100:
            break
    return None


def main():
    rapor = sys.argv[sys.argv.index("--rapor") + 1] if "--rapor" in sys.argv else None
    satir, kirmizi = [], 0
    hedefler = [(r, r, i, a) for r, (i, a) in URUNLER.items()]
    hedefler.append(("champion-battle-manager",) + CBM)
    for ad, repo, ios_d, and_d in hedefler:
        try:
            ti = son(repo, ios_d)
            ta = son(repo, and_d)
        except Exception as e:  # erişilemeyen repo denetimi durdurmaz
            satir.append(f"| {ad} | ? | ? | okunamadı ({e.__class__.__name__}) |"); continue
        if ti and (ta is None or ti - ta > PAY):
            kirmizi += 1; durum = "KIRMIZI: Android paketi eksik"
        else:
            durum = "✓"
        f = lambda t: t.strftime("%d.%m %H:%M") if t else "-"
        satir.append(f"| {ad} | {f(ti)} | {f(ta)} | {durum} |")
    metin = "# İki mağaza denetimi\n\n| Ürün | Son iOS | Son Android | Durum |\n|---|---|---|---|\n" + "\n".join(satir) + "\n"
    print(metin)
    if rapor:
        open(rapor, "w").write(metin)
    sys.exit(1 if kirmizi else 0)


if __name__ == "__main__":
    main()
