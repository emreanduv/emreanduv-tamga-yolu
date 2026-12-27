#!/usr/bin/env python3
"""play-yukle.py denetimi: sahte Google yanıtlarıyla, internetsiz ve anahtarsız. Sorun varsa çıkış 1.
Kullanım: python3 ortak/testler/play-yukle-denetimi.py [play-yukle.py yolu]   (ek paket gerekmez)"""
import contextlib, io, json, os, pathlib, runpy, sys, tempfile, types
KOK = pathlib.Path(__file__).resolve().parents[2]
BETIK = sys.argv[1] if len(sys.argv) > 1 else str(KOK / "ortak/play/play-yukle.py")
durum = {}


class Yanit:
    def __init__(self, kod, govde): self.status_code, self.text = kod, govde if isinstance(govde, str) else json.dumps(govde)
    def json(self): return json.loads(self.text)


class Oturum:
    def __init__(self): self.headers = {}; durum["baglandi"] = True
    def post(self, url, **k):
        if url.endswith("/bundles?uploadType=media"): durum["yuklendi"] = True; return durum["yukleme"]
        if url.endswith(":commit"):
            assert k["params"] == {"changesInReviewBehavior": "ERROR_IF_IN_REVIEW"}
            durum["gonderildi"] = True; return durum["gonder"]
        assert url.endswith("/edits"), url; return Yanit(200, {"id": "d1"})
    def get(self, url, **k): assert url.endswith("/tracks"), url; return Yanit(200, {"tracks": durum["kanallar"]})
    def put(self, url, json=None, **k): durum["kanal"] = url.rsplit("/", 1)[1]; durum["kayit"] = json; return Yanit(200, {})
    def delete(self, url, **k): durum["silindi"] = True; return Yanit(204, "")


def modul(ad, **k): m = types.ModuleType(ad); m.__dict__.update(k); sys.modules[ad] = m; return m
kimlik = types.SimpleNamespace(token="sahte", refresh=lambda r: None)
modul("requests", Session=Oturum)
sa, au = modul("google.oauth2.service_account"), modul("google.auth", default=lambda scopes: (kimlik, None))
modul("google.oauth2", service_account=sa); modul("google", auth=au)
modul("google.auth.transport"); modul("google.auth.transport.requests", Request=object)
paket = tempfile.NamedTemporaryFile(suffix=".aab")


def kos(kanallar, *arg, gonder=None, kod=50, yukleme=None, yayin="completed", env_kanal=None, bayrak=None):
    durum.clear()
    durum.update(kanallar=[{"track": t, "releases": [{"versionCodes": [str(k)], "status": y} for k, y in (v if isinstance(v, list) else [(v, yayin)] if v else [])]} for t, v in kanallar.items()],
                 yukleme=yukleme or Yanit(200, {"versionCode": kod}), gonder=gonder or Yanit(200, {"id": "d1"}))
    for a in ("KANAL", "PLAY_SERVICE_ACCOUNT_JSON", "GITHUB_STEP_SUMMARY"): os.environ.pop(a, None)
    os.environ["PAKET"] = "com.ornek.deneme"
    if env_kanal: os.environ["KANAL"] = env_kanal
    sys.argv = ["play-yukle.py", bayrak or paket.name, *arg]; cikti, cikis = io.StringIO(), 0
    with contextlib.redirect_stdout(cikti):
        try: runpy.run_path(BETIK, run_name="__main__")
        except SystemExit as e: cikis = e.code or 0
    return cikis, cikti.getvalue(), dict(durum)


def hata(mesaj, kod=400, sebep=None):
    h = {"code": kod, "message": mesaj, "status": "FAILED_PRECONDITION" if kod == 400 else "PERMISSION_DENIED"}
    if sebep: h["details"] = [{"@type": "type.googleapis.com/google.rpc.ErrorInfo", "reason": sebep}]
    return Yanit(kod, {"error": h})


kotu = 0
def bak(ad, ok):
    global kotu; print("✓" if ok else "✗", ad); kotu += not ok


for ad, kanallar, hedef in [
    ("üretimde sürüm var → üretim (G135)", {"production": 40, "beta": 45, "alpha": 20, "internal": 48}, "production"),
    ("üretim boş, kapalı testte sürüm var → alpha", {"production": 0, "alpha": 20, "internal": 45}, "alpha"),
    ("açık test daha ileride → beta", {"beta": 40, "alpha": 20}, "beta"),
    ("özel kapalı kanal daha ileride → o", {"alpha": 20, "testciler": 30}, "testciler"),
    ("yalnız dahili test → internal", {"internal": 40}, "internal"),
    ("hiç sürüm yok → internal", {}, "internal")]:
    c, y, d = kos(kanallar, "otomatik", "1.2.3")
    bak(f"otomatik: {ad}", c == 0 and d.get("kanal") == hedef and "gonderildi" in d)
for ad, kanallar, hedef in [
    ("üretimde yalnız taslak 36, kapalı testte yayında 40 → alpha", {"production": [(36, "draft")], "alpha": [(40, "completed")]}, "alpha"),
    ("üretimde yalnız taslak, başka kanal yok → internal", {"production": [(36, "draft")]}, "internal"),
    ("üretimde taslak ve yayında sürüm → üretim", {"production": [(36, "completed"), (41, "draft")], "alpha": [(40, "completed")]}, "production"),
    ("üretim kademeli yayında → üretim", {"production": [(36, "inProgress")], "alpha": [(40, "completed")]}, "production"),
    ("üretim durdurulmuş → üretim", {"production": [(36, "halted")], "alpha": [(40, "completed")]}, "production"),
    ("açık testte yalnız büyük taslak → alpha", {"beta": [(45, "draft")], "alpha": [(40, "completed")]}, "alpha"),
    ("açık testte yayın 30 ve taslak 45, kapalı test 40 → alpha", {"beta": [(30, "completed"), (45, "draft")], "alpha": [(40, "completed")]}, "alpha")]:
    c, y, d = kos(kanallar, "otomatik", "1.2.3")
    bak(f"taslak: {ad}", c == 0 and d.get("kanal") == hedef and "gonderildi" in d)
c, y, d = kos({"alpha": [(40, "completed"), (51, "draft")]}, "otomatik"); bak("seçilen kanalda daha büyük taslak kod varsa yine kırmızı", c == 1 and "::error::" in y and "gonderildi" not in d)
c, y, d = kos({"production": 40}); bak("kanal verilmezse otomatik", c == 0 and d.get("kanal") == "production")
c, y, d = kos({"production": 40, "alpha": 20}, "alpha"); bak("elle seçilen kanal geçerli", c == 0 and d.get("kanal") == "alpha")
c, y, d = kos({"production": 40, "alpha": 20}, env_kanal="alpha"); bak("ortamdan gelen kanal geçerli", c == 0 and d.get("kanal") == "alpha")
c, y, d = kos({"production": 40}, "otomatik", bayrak="--deneme"); bak("bağlantı denemesi hiçbir şey yüklemez", c == 0 and "yuklendi" not in d and "gonderildi" not in d and d.get("silindi"))

INC = "You already have changes in review. Cancel this review or wait for it to complete before you try again."
for ad, g in [("belgedeki yanıt", hata(INC, sebep="CHANGES_ALREADY_IN_REVIEW")), ("yalnız ileti", hata(INC)), ("yalnız sebep kodu", hata("…", sebep="CHANGES_ALREADY_IN_REVIEW"))]:
    c, y, d = kos({"alpha": 20}, "otomatik", gonder=g); bak(f"zaten incelemede ({ad}): kırmızı", c == 1 and "::error::" in y and "zaten incelemede" in y and "::warning::" not in y and "incelemeye gönderildi" not in y and d.get("silindi"))
for ad, g in [
    ("incelemeye kendiliğinden gönderilemez", hata("Changes cannot be sent for review automatically. Please set the query parameter changesNotSentForReview to true. Once committed, the changes in this edit can be sent for review from the Google Play Console UI.")),
    ("changesNotSentForReview verilmemeli", hata("Changes are sent for review automatically. The query parameter changesNotSentForReview must not be set.")),
    ("inceleme sözü geçen başka hata", hata("This release needs a policy review declaration.")),
    ("yetki yok", hata("The caller does not have permission", 403)), ("403 ile gelen inceleme iletisi", hata(INC, 403)),
    ("sunucu hatası, JSON değil", Yanit(502, "<html>review</html>")), ("biçimsiz JSON", Yanit(400, '["review"]')), ("boş yanıt", Yanit(500, ""))]:
    c, y, d = kos({"alpha": 20}, "otomatik", gonder=g); bak(f"gönderme hatası ({ad}): kırmızı", c == 1 and "::error::" in y and "::warning::" not in y)
for ad, eski, yayin, kirmizi in [
    ("aynı kod kanalda yayında", 50, "completed", False), ("aynı kod kademeli yayında", 50, "inProgress", False),
    ("aynı kod yalnız taslakta", 50, "draft", True), ("aynı kod durdurulmuş", 50, "halted", True),
    ("kanalda daha büyük kod var", 51, "completed", True), ("taslakta daha büyük kod var", 51, "draft", True)]:
    c, y, d = kos({"alpha": eski}, "alpha", yayin=yayin)
    bak(f"{ad}: gönderilmez, {'kırmızı' if kirmizi else 'yeşil'}", c == int(kirmizi) and ("::error::" in y) == kirmizi and ("zaten yayında" in y) != kirmizi and "gonderildi" not in d and d.get("silindi"))
c, y, d = kos({"alpha": 20}, "otomatik", yukleme=hata("Version code 50 has already been used.", 403)); bak("paket yüklenemezse kırmızı", c == 1 and "gonderildi" not in d)
print(f"KALDI ({kotu})" if kotu else "GEÇTİ"); sys.exit(1 if kotu else 0)
