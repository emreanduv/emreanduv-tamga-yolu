# Tamga Yolu 1.0.2 — App Store (11 Aralık 2026)

Emre'nin onayıyla ("en son güncel sürümlerle çıkalım") gönderildi. Derleme 8, main 9477bab.

## İçerik (1.0.1'den sonra biriken)
- Yeni tamgada kibar bildirim izni, oyunun dünyasından haberler (G109), Ayarlar'da aç/kapa
- iPhone'da da çalışan titreşim (G110), vuruş sarsıntısı ve duraklaması (G117, his.js)
- Ana menü ve Ayarlar'da Oyunlarımız (P06), Yardım'da Lisanslar ve kaynaklar (HUKUK H5)
- İpucu kartında "Rehberi atla" (G124, test ekibi raporu)

## Denetimler
- yayin-kontrol.sh: tamam (Türkçe yazı, tanımsız isim, sürüm 1.0.2 > 1.0.1)
- dogrula.py: hata yok
- ses-donus-denetimi (Kervan Yolu aracı): GEÇTİ
- Mola kuralı (G128): MENÜ her zaman görünür, START → ANA MENÜ; sıra tabanlı oyun, arka planda kayıt

## Mağaza
- Sürüm 1.0.2 + derleme 8, yenilikler metni TR/EN, WAITING_FOR_REVIEW
- Onay gelince store/SON-SURUM → 1.0.2
- Bekleyen: Google Play'de Tamga Yolu kaydı yok (vitrin play: ''); G125 tema (Sistem/Aydınlık/Koyu) sonraki sürüme

## Google Play (12 Aralık 2026)
- Play Console'da uygulama açıldı (com.anduv.tamgayolu, kimlik 4973385745798957644); bütün uygulama içeriği beyanları tamamlandı: gizlilik politikası (vitrin), veri toplanmıyor/paylaşılmıyor, reklam yok, hedef kitle 13+, içerik derecelendirme (PEGI 3, ESRB Everyone; fantastik yaratık savaşı, kan yok, uygulama içi satın alma), tacir durumu.
- Mağaza girişi TR + EN (`store/play/liste.json`; iCloud satırı Android yedeğiyle değiştirildi), simge, öne çıkan görsel, 6'şar telefon görüntüsü. Kategori: Rol Oyunu; iletişim emreanduvart@gmail.com, destek sayfası vitrinde.
- Kapalı test (Alpha): testers-community@googlegroups.com grubu, 177 ülke, geri bildirim adresi emreanduvart@gmail.com. Dahili testte "Mr. Anduv! Testçiler" listesi işaretli.
- Sürüm 7 (1.0.2) imzalı AAB (`builds` dalı) yüklendi, notlar `store/play/surum-notu-1.0.2.txt`; 18 değişiklik incelemeye gönderildi.
- Tek seferlik ürün com.anduv.tamgayolu.tamsurum (seçenek tam-surum) 1,99 $ ile etkin (Türkiye 119,99 TL, Play dönüşümü).
- Üretim için şart: en az 12 testçi, 14 gün kapalı test.
- Testers Community (12 Ara 2026): 1 Starter kredisiyle başvuruldu (15 testçi, 16 gün); test bağlantısı https://play.google.com/apps/testing/com.anduv.tamgayolu. Gün 0, Google'ın kapalı test onayı bekleniyor. Kalan kredi: 1 Starter.
