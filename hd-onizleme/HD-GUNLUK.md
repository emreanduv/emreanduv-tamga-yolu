# HD günlüğü

- 2026-11-12: İlk önizleme yayında (oba, Dede Korkut, Bozbörü, Kazcık karşılaşması, WebXR). Plan yazıldı.
- 2026-11-12 (2): Adım 1 bitti. `main.js` modüllere bölündü (`src/`: sahne, oba, karakterler, oyuncu, giris, diyalog, savas, kamera, xr, dil, klasik, durum). Klasik veri içe aktarılıyor: yaratık/hamle adları ve seviyeler `../src/veri.js`'ten, İngilizceleri `../src/dil-en.json`'dan (KAZCIK → GOSLING, GÖK PENÇE → SKY CLAW), tip etkinliği `etki()` ile, deneyim klasik formülle (35). Oyun kolu (Gamepad API) eklendi; dar ekranda can kutuları artık üst üste binmiyor.
- Sıradaki: adım 2, gerçek dövüş (klasik hasar formülü, PP, 4 hamle, DEĞİŞ/HEYBE/KAÇ).
