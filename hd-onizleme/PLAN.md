# Tamga Yolu · Modern görünüm (HD) çalışma planı

Emre Japonya'dayken (12–19 Kasım 2026) her gün kendiliğinden ilerleyen iş. Emre "patron sensin, onay alma" dedi: adımlar sırayla yapılır, her çalışmada bir sonraki işaretsiz adım alınır.

**Temel karar:** Modern görünüm ayrı bir oyun değil, aynı oyunun ikinci yüzü. İleride Ayarlar'da "Klasik / Modern" seçeneği olacak; oyunun tamamı hazır olmadan bu düğme açılmaz. Klasik oyun (`src/`) bu çalışmada **değiştirilmez**; yalnız okunur ve verisi (`src/veri.js`, harita tanımları, `src/dil-en.json`) içe aktarılır.

**Yer:** `hd-onizleme/` (Vite + three.js, tek dosya derleme). Önizleme artifact'i: slug `4511272f-1b64-4560-abc5-51828c8e782c` (her yayından önce `get_artifact` ile güncel sürümü al, `publish_files` ile `dist/index.html`'i yayınla).

**Kurallar:** Evren kitabı (`evren/EVREN.md`) ve CLAUDE.md geçerli. İlk ekranda dil sorusu, "Bir Mr. Anduv! yapımıdır.", Türkçe + İngilizce. Ücretsiz/açık kaynak araçlar. Telefon (dik ekran, dokunmatik), klavye/oyun kolu ve WebXR (Quest) birlikte çalışır.

## Adımlar

- [x] 0. İlk önizleme: oba, Dede Korkut, Bozbörü, uzun otta Kazcık karşılaşması, WebXR (12 Kasım)
- [x] 1. Proje düzeni (12 Kasım): `main.js`'i modüllere böl (sahne, karakterler, giriş, diyalog, savaş, kamera, xr); klasik veriyi içe aktar (`../src/veri.js`: YARATIK, HAMLE, tip tablosu). Önizleme aynen çalışmaya devam etsin.
- [x] 2. Gerçek dövüş (13 Kasım): klasik oyunun dövüş kurallarıyla (hasar formülü, tip etkinliği, PP, seviye/deneyim) 3D dövüş. Hamle menüsü 4 hamle, DEĞİŞ, HEYBE (kement ile yakalama), KAÇ.
- [ ] 3. Yaratık yapım kiti: parçalardan (gövde, baş, burun/gaga, kulak/boynuz, kanat, kuyruk, bacak) türe göre kurulan düşük poligonlu modeller; renkler piksel çizimin paletinden. Önce 20 tür (yoldaşlar ve ilk bölümlerin yabanileri), sonra hepsi. Bitig'de 3D döndürülebilir görünüm.
  - [x] 3a (14 Kasım): kit (`src/kit.js`: dört ayaklı, kuş/yarasa, böcek, iye, kabuklu planları), ilk 20 tür + Bozbörü/Kazcık, Bozkır Yolu yabanileri uzun otta, Bitig 3D (`src/bitig.js`).
  - [ ] 3b: kalan türler (evrimler önce: Gökbörü/Akbörü, Yağız/Kırat, Sungur/Tuğrul, Arslan…), sonra hepsi.
- [ ] 4. Haritadan 3D dönüştürücü: klasik haritaların karo dizilerini (`karo`, `binalar`, `kisiler`, `gecis`) otomatik 3D'ye çevir (duvar/kaya, su, ağaç, uzun ot, yol, otağ/ev/tamga otağı). Ak Oba ve Bozkır Yolu ile başla.
- [ ] 5. İlk oynanabilir dilim: Ak Oba → Bozkır Yolu → Kayın Ormanı → Orhun Obası, kişilerle konuşma (klasik diyaloglar), geçişler, Basat'la ilk tamga dövüşü, kayıt.
- [ ] 6. VR: Quest'te birinci şahıs yürüyüş (sol çubuk), dönüş (sağ çubuk, adım adım), ışınla seçme ile konuşma ve dövüş menüsü.
- [ ] 7. Cila: ışık/gökyüzü günün saatine göre, sesler (klasik oyunun ses motoru), yürüyüş/saldırı animasyonları, performans (telefonda 60 kare).

Her çalışmanın sonunda `HD-GUNLUK.md`'ye tarihli kısa not yazılır, bu listede biten adım işaretlenir.
