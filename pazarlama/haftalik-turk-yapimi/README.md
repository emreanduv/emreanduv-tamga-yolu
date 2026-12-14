# Haftalık: Türk yapımı oyunlar ve uygulamalar

Her pazartesi sabahı LinkedIn'den başlayarak (Instagram, TikTok, X, YouTube @MrAnduv ve @EmreAnduv) paylaşılan sinematik liste seti (Emre, 28 Kasım 2026). Tasarım, çok beğenilen ilk Canva setinin devamıdır: Canva'da "Mr. Anduv! oyunları Instagram carousel" (DAHboPypYlk). Kapak "Türk yapımı oyunlar, tek isimde. Kaydır →", her yapıma bir sinematik görsel, kapanışta "Hepsi tek sayfada." ve App Store'da "Emre Anduv" arama adımları.

## Görsel kütüphanesi (`sanat/`)
- Yazısız sinematik görseller, 1080×1440. Canva yapay zekâsıyla üretildi; yazılar `uret.py` ile üstüne basılır (Türkçe harfler doğru, her hafta değiştirilebilir).
- Canva'daki kaynak: "Türk yapımı oyunlar - 30 Kasım 2026 (görsel kaynakları)" (DAHcMFb8C38).
- Görseli olmayan yapımlar (`ekran`) oyun içi çekimle gösterilir: arkada bulanık sahne, önde altın çerçeveli telefon ya da yatay ekran. Canva hakkı yenilenince bunlar için de sinematik görsel üretilip `sanat/`'a konur (Champion Battle Manager 30 Kas 2026'da, Yel Kanadı, Kurt Yolu ve Nutuk Salonu 7 Ara 2026'da, Dönen Sofra 14 Ara 2026'da yapıldı: `sanat/cbm.jpg`, `sanat/yel.jpg`, `sanat/kurt.jpg`, `sanat/nutuk.jpg`, `sanat/donen.jpg`; Malazgirt ve Yaşam Rehberi oyun sahnesiyle tam sayfa, şu an `ekran` kullanan yapım yok).
- Canva görsel istemi kalıbı: "Cinematic epic poster background, no text, no letters: <sahne>, deep navy and warm gold palette, upper third dark open sky for a title", oran 3:4. Kutsal mekân/eşya yalnız uzaktan siluet ya da ışık; kişi tasviri saygı kurallarına uygun (evren/EVREN.md).
- Canva'dan indirme: dışa aktarım bağlantısı (export-download.canva.com) 30 Kas 2026'da bulut oturumunun kabuğundan da doğrudan indi (curl); inmezse Emre'nin Mac'indeki yerleşik tarayıcıdan açılır, İndirilenler'den buraya taşınır.
- App Store listesi: WebFetch izni beklerken takılırsa `https://itunes.apple.com/lookup?id=1866241420&entity=software&country=tr&lang=tr_tr` kabuktan çalışır (ad, sürüm, açıklama; alt başlık vermez).

## Her hafta
1. App Store geliştirici sayfasına bak (https://apps.apple.com/tr/developer/emre-anduv/id1866241420?l=tr): yeni yapım var mı, adı ya da alt başlığı değişen var mı. Yeni yapımı `urunler.json`'a ekle (`baslik` satır kırılımıyla, `sanat` ya da `ekran`+`bicim`), "rozet": "YENİ" ver ve başa koy; önceki haftanın YENİ rozetini kaldır.
2. Metinleri mağaza sayfasıyla karşılaştır (alt başlık `bir`, ücretsiz kısım `fiyat`). Mağazada olmayan sürümün özelliği gösterilmez; her yapım için doğru olmayan iddia yazılmaz.
3. `tarih`'i paylaşım gününe (pazartesi) çek.
4. `python3 uret.py urunler.json <çıktı>` (3:4, 1080×1440) ve `python3 uret.py urunler.json <çıktı>/hikaye 9x16`. LinkedIn için 3:4'ten PDF; X için kapak, iki kart ve kapanış.
5. Her görseli gözle kontrol et: başlık kenara taşmıyor (otomatik küçülür), "ı" boş değil, görsel bozuk değil.
6. Mac: `Belgeler/Sosyal-Tanitim/Haftalik-Turk-Yapimi/<tarih>/`. Metinler `PAYLASIM-METINLERI.md`.
7. Instagram, TikTok ve YouTube görselleri ters sırayla alır; yükledikten sonra sürükleyerek düzelt. X seçim sırasını korur.

`uret-liste.py`: eski ikon ızgaralı liste tasarımı (yedek).
