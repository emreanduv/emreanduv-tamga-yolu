# Mağaza durumu: repo ↔ App Store ↔ Google Play (G135)

Kural (Emre, 10 Aralık 2026): "mağazada her zaman en son güncel sürüm olur." Ayrıntı her reponun CLAUDE.md'sinde, evren kitabı 12. bölüm. Bu tablo her yayından sonra güncellenir; bir üründe işe başlarken önce bu satıra bakılır.

App Store durumu `kaptan-mecit` → `asc-durum.yml` (bundle=`hepsi`) ile tek seferde okunur; hazırlanan sürüme derleme `kip=bagla` ile bağlanır. Google Play durumu Play Console → "En yeni sürümler ve paketler".

## 12 Aralık 2026 öğlen (App Store durumu asc_hepsi ile okundu: 12 ürün yayında)

| Ürün | main | App Store | Google Play | Sıradaki adım |
|---|---|---|---|---|
| Malazgirt Akıncıları | 2.4.0 | 2.4.0 yayında | 2.4.0 üretimde (11 Ara) | ✓ güncel |
| Kaptan Mecit | 1.7.10 | 1.7.10 yayında | dahili 1.7.2 · kapalı 1.7.10 kaydedildi | Play: "tacirlik durumu beyanı" (Emre) → incelemeye gönder; Play'de Tam Sürüm ürünü (`com.anduv.kaptanmecit.tamsurum`, 1,99 $) açılmalı |
| Nutuk Salonu | 1.2.5 | 1.2.5 yayında | dahili 1.2.5 (10 Ara) | App Store 1.2.5 (yeni simge) sıradaki derlemede |
| Kervan Yolu | 1.3.8 | 1.3.7 onaylandı (12 Ara); **1.3.8 App Store incelemesinde** (13 Ara, Emre onayı: kasa seferi spanzet düzeltmesi, serbest modda yük kendiliğinden, dürüst sefer raporu) | kapalı 1.3.5 incelemede | onay gelince SON-SURUM 1.3.8; Play onayı gelince en son sürüm Play'e |
| Kurt Yolu | 1.6.3 | 1.6.3 yayında | dahili 1.6.3 (10 Ara) | App Store güncel (12 Ara) |
| Tulpar (Karagöz ile Hacivat: Gök Yolu) | 1.1.4 | 1.1.3 yayında; **1.1.4 (13) App Store incelemesinde** (12 Ara, Emre onayı: Rehberi atla) | kapalı test 1.1.3 incelemede (12 Ara; testers-community grubu, 178 ülke); Tam Sürüm `com.anduv.tulpar.tamsurum` 1,99 $ etkin | cihaz denemesinden sonra 1.1.4 incelemeye |
| Yaşam Rehberi | 1.6.2 | 1.6.3 yayında | dahili 1.6.2, kapalı taslak | App Store güncel (12 Ara) |
| Tamga Yolu | 1.0.2 | 1.0.2 yayında | 1.0.2 (7) kapalı test incelemede (12 Ara; Testers Community grubu, 177 ülke) | App Store güncel; Play ilk inceleme bekleniyor |
| Champion Battle Manager | 4.27.4 | 4.25.2 yayında; **4.27.4 (133) App Store incelemesinde** (12 Ara, Emre onayı; 133 = 132 + ortak pano KARAGÖZ İLE HACİVAT, eşleme raporu SARI) | kapalı test (Alpha): 4.27.1 (62) yayında; 4.27.4 (65) 12 Ara 2026 incelemeye gönderildi | Steam: mağazada henüz yok (Steamworks AppID yok; masaüstü paketi her sürümde GitHub ön sürümüne çıkar, son: 4.27.6). Android AAB artık iş akışında CBM_PLAY anahtarıyla imzalanır (champion-android.yml) |
| Yokuş Yolu | 1.0.5 | 1.0.4 yayında; **1.0.5 (14) App Store incelemesinde** (12 Ara, Emre onayı: gerçek motor sesi, kuşlar, akçe/çarpma kayıtları, toprak katmanları, Rehberi atla) | kapalı test (Alpha): 1.0.4 (2) yayında (12 Ara onay), 12+ testçi kayıtlı, 14 gün sayıyor; Testers Community grubu, 178 ülke, içerik PEGI 3, Tam Sürüm ürünü etkin | cihaz denemesinden sonra 1.0.5 incelemeye |
| Yel Kanadı | 1.0.4 | 1.0.2 yayında; **1.0.4 (12) App Store incelemesinde** (12 Ara, Emre onayı: gerçek ses efektleri, Mr. Anduv! FM) | Play Billing + imzalı AAB hazır | cihaz denemesinden sonra 1.0.4 incelemeye |
| Kırmızı Yalı | 1.3.3 | 1.0.0 reddedildi | kapalı 1.3.3 kaydedildi | Play: tacirlik beyanı (Emre) → gönder; App Store reddi ayrıca ele alınır |
| Legend Heads | 1.5.0 | 1.4.5 reddedildi | kapalı 1.5.0 (10 Ara) | App Store: KM içinde yaşar, ret dikkatle |
| Topçular | 1.4.3 | 1.0.0 reddedildi | kapalı 1.0.0 | Play AAB imzası yok (yükleme anahtarı sırrı); App Store reddi dikkatle |
| Hisar: Kara Gece | 1.3.5 | 1.1.0 reddedildi | kapalı 1.1.0 | Play AAB imzası yok; App Store reddi dikkatle |
| Dönen Sofra | 1.1.1 | 1.1.0 (44) yayında (12 Ara) | Kapalı test (Alpha) 1.1.1 (10) incelemede (12 Ara); testers-community@googlegroups.com, 178 ülke; dahili testte Mr. Anduv! Testçiler; Tam Sürüm (com.anduv.donensofra.tamsurum, 1,99 $) etkin | Testers Community'ye gönderildi (12 Ara, Starter, 15 testçi, gün 0/16); Play onayı gelince sayaç başlar, sonra üretim başvurusu |
| Gökalp | 1.0.0 | 1.0 hazır, gönderilmedi | Play'de uygulama yok | Emre'nin "ver" demesi + App Privacy "Publish" |
| Demir Kağnı, Denge, Şehir Turu, Ayaz, Gezi Pasaportu, Fırsat Vitrini, Saat Vitrini | — | hazırlanmış, ilk başvuru yok | — | yeni ürünler App Store'a tek tek (4.3) |

Notlar:
- App Store'a inceleme öncesi cihaz denemesi kuralı (Yayın güvenliği): TestFlight'ta açılıp yeni özellikler gözle görülür, sonra gönderilir.
- Play'de yalnız Malazgirt üretimde; ötekiler kapalı/dahili testte. Üretime erişim formu (`store/play-uretim-erisimi.md`) ve tacirlik beyanı Emre'nin.
