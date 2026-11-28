# Haftalık: Türk yapımı oyunlar ve uygulamalar

Her pazartesi sabahı LinkedIn'den başlayarak (Instagram, TikTok, X, YouTube @MrAnduv ve @EmreAnduv) paylaşılan liste seti (Emre, 28 Kasım 2026).

## Her hafta
1. App Store geliştirici sayfasına bak (https://apps.apple.com/tr/developer/emre-anduv/id1866241420?l=tr): yeni yapım var mı, adı ya da alt başlığı değişen var mı. Yeni yapımı `urunler.json`'a ekle (ikon: `ikon/<ad>.png` repo AppIcon'undan; görsel: `kaynak/<ad>.jpg`, en güncel sürümden çekim), "rozet": "YENİ" ver; bir önceki haftanın YENİ rozetini kaldır.
2. Metinleri mağaza sayfasıyla karşılaştır (sayılar, ücretsiz kısım). Uydurma özellik yazma; mağazada olmayan sürümün özelliği gösterilmez.
3. `tarih` alanını paylaşım gününe (pazartesi) çek. Sıra: yeni yapımlar başa, sonra dönüşümlü.
4. `python3 uret.py urunler.json cikti-4x5` ve `python3 uret.py urunler.json cikti-9x16 9x16`; LinkedIn için 4x5'ten PDF; X için kapak + 2 kart + kapanış.
5. Mac: `Belgeler/Sosyal-Tanitim/Haftalik-Turk-Yapimi/<tarih>/`. Metinler `PAYLASIM-METINLERI.md`.
6. Instagram, TikTok ve YouTube görselleri ters sırayla alır; yükledikten sonra sürükleyerek düzelt. X seçim sırasını korur.

Küçük büyük harfli yazılar `tr_ust()` ile (i → İ). Yazı tipleri `fonts/` içinde, latin aralığında U+0131 var.
