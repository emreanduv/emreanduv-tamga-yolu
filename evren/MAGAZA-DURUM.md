# Mağaza durumu: repo ↔ App Store ↔ Google Play (G135)

Kural (Emre, 10 Aralık 2026): "mağazada her zaman en son güncel sürüm olur." Ayrıntı her reponun CLAUDE.md'sinde, evren kitabı 12. bölüm. Bu tablo her yayından sonra güncellenir; bir üründe işe başlarken önce bu satıra bakılır.

App Store durumu `kaptan-mecit` → `asc-durum.yml` (bundle=`hepsi`) ile tek seferde okunur; hazırlanan sürüme derleme `kip=bagla` ile bağlanır. Google Play durumu Play Console → "En yeni sürümler ve paketler".

## 31 Aralık 2026 sabah: 5 oyun Google Play üretimine (Emre: "hepsini canlıya al, en son güncel sürümleriyle")
Kapalı testi biten ve üretim erişimi verilen 5 oyun, kapalı testteki son sürümleriyle Play Console'da üretime yükseltildi; 178 ülke eklendi, değişiklikler Google incelemesine gönderildi (31 Ara 09:30–10:00):
- Yokuş Yolu 1.0.13 (13), Tamga Yolu 1.0.14 (20), Yel Kanadı 1.0.15 (8), Dönen Sofra 1.1.12 (47), Karagöz ile Hacivat: Gök Yolu 1.1.14 (11). Yalnız uyarı: R8 eşleme dosyası (yayını durdurmaz).
- Play'de zaten üretimde: Kervan Yolu, Malazgirt.
- Play'de hâlâ test kanalında (üretim için 12 test kullanıcısı + 14 gün şartı): Kaptan Mecit (1 kayıtlı), Champion Battle Soccer Manager (0 kayıtlı); Nutuk Salonu, Yaşam Rehberi, Legend Heads, Kırmızı Yalı, Hisar, Topçular kapalı test; Kurt Yolu dahili test. Saat Vitrini taslak.

App Store (asc tüm durum, 31 Ara 06:26 UTC):
- READY_FOR_SALE (son derleme): Kurt Yolu 1.6.15, Nutuk Salonu 1.2.13, Dönen Sofra 1.1.12, Yokuş Yolu 1.0.13, Yel Kanadı 1.0.15, Kaptan Mecit 1.8.5, Tamga Yolu 1.0.14, Gök Yolu 1.1.13, Yaşam Rehberi 1.8.4, Malazgirt 2.5.12.
- WAITING_FOR_REVIEW: Champion Battle Soccer Manager 4.34.0 (208; 4.32.0 satışta), Kervan Yolu 1.3.43 (166; 1.3.42 satışta).
- Fark: Gök Yolu Play'de 1.1.14, App Store'da 1.1.13 (1.1.14 iOS derlemesi alınmamış); sıradaki derlemede eşitlenir.
- REJECTED: Kırmızı Yalı 1.0.0, Topçular 1.0.0, Legend Heads 1.4.5, Hisar 1.1.0. Gönderilmemiş (TestFlight): Denge, Gökalp, Demir Kağnı, Ayaz, Şehir Turu, Gezi Pasaportu, Fırsat Vitrini, Saat Vitrini.

## 24 Aralık 2026 gece: Android eksikleri kapatıldı (Emre: "iki mağazaya da gitsin, tüm oyun ve uygulamalarımız")
23 Aralık gecesi App Store'a giden sürümlerin Android paketleri derlenmemişti; Emre Android'de CBM 4.28.5 ve KM 1.8.3'ü oynadı ("hiçbir düzeltmemiz yansımamış").
- Google Play'e gönderildi: Kaptan Mecit 1.8.4 (54) kapalı test, Champion Battle Soccer Manager 4.29.10 (81) kapalı test (ikisi Play Console'a sayfa içinden), Kervan Yolu 1.3.31 (31) üretim, Yaşam Rehberi 1.8.3 (54) kapalı test (play-yukle).
- Play'de zaten aynı sürüm: Malazgirt 2.5.10, Kurt Yolu 1.6.11, Nutuk Salonu 1.2.12, Dönen Sofra 1.1.9, Yel Kanadı 1.0.13, Gök Yolu 1.1.12 (9), Tamga Yolu 1.0.11 (17), Kırmızı Yalı 1.4.2, Legend Heads 1.6.3, Topçular 1.5.3, Hisar 1.3.12, Demir Kağnı 1.0.4.
- Tamga Yolu ve Gök Yolu'nun yeni simgeli derlemeleri imzasız çıkıyor (depoda yükleme anahtarı sırrı yok); Play'deki 1.0.11 ve 1.1.12 aynı sürüm, yalnız simge eski. Sırların GitHub'a girmesi Emre'nin adımı.
- Yokuş Yolu: yeni yükleme anahtarı geçerli; 1.0.12 (10) 25 Ara 22:47'de Google Play kapalı teste (alpha) yüklendi, Google incelemesinde.
- Yeni denetim: `ortak/iki-magaza-denetimi.py` + `.github/workflows/iki-magaza.yml` (günde iki kez): main'deki son iOS derlemesi son Android derlemesinden yeniyse KIRMIZI. App Store'a gönderimden sonra Android paketi unutulamaz.

## 23 Aralık 2026 gece: 6 sürüm App Store incelemesinde (Emre'nin onayı: "gönderebilirsin")
- WAITING_FOR_REVIEW: Kervan Yolu 1.3.31 (154), Tamga Yolu 1.0.11 (18), Yaşam Rehberi 1.8.3 (77), Kaptan Mecit 1.8.4 (87, ad "Kaptan Mecit: 3D Futbol", açıklamalı yatay kareler), Champion Battle Soccer Manager 4.29.10 (182, 6 farklı ekranla TR + EN set), Karagöz ile Hacivat: Gök Yolu 1.1.12 (21). Yel Kanadı 1.0.13 zaten incelemede.
- Kervan, Tamga, YR, KM, CBM yeni gerçekçi simgeyle (G153) yeniden derlendi; Gök Yolu 1.1.12 eski simgeyle (yeni simge sonraki sürümde).
- KM ve CBM: beta → main (#133), champion-beta → champion-4 (#134) birleştirildi, derlemeler ana dallardan.
- Yaşam Rehberi: v17 iPhone kareleri 6,9" setine taşındı (yasam-rehberi, iphone67); App Store'da İngilizce sayfa yok, EN seti bekliyor.
- Yokuş Yolu Play: yükleme anahtarı kayıptı; yeni anahtar Emre'nin Mac'inde (Belgeler/Yokus-Yolu/imza-anahtari), Play sıfırlama talebi 25 Ara 22:32'de geçerli; imzalı 1.0.12 (10) play-yukle.yml ile alpha kanalına yüklendi (25 Ara 22:47), incelemede.
- Not: KM ve CBM'in App Store gizlilik bağlantısı claude.ai artifact adresi; kural vitrin adresi (emreanduv.github.io/...). Sonraki sürümde düzeltilecek.

## 23 Aralık 2026: Tamga Yolu 1.0.11 (Testers Community raporu: G158 geri tuşu, G159 dinamik rehber, Play ASO)
- Google Play kapalı test (alpha): 1.0.11 (17) incelemede; mağaza girişi "Tamga Yolu: Monster RPG" + yeni TR/EN açıklamalar aynı gönderimde. Kapalı test 14 günü doldurdu; üretime başvuru 27 Aralık 10:11'de gönderildi, Google incelemesinde (cevaplar `store/play-uretim-erisimi.md`).
- App Store: 1.0.10 incelemede (dokunulmadı); 1.0.11 TestFlight'ta, onaydan sonra gönderilir.
- Not: depoda ANDROID_KEYSTORE sırları yok; 1.0.11 AAB yükleme anahtarıyla oturumda imzalanıp `builds` dalına kondu (1.0.2 ile aynı sertifika). Sırların GitHub'a girmesi Emre'nin adımı.

## 22 Aralık 2026 gece: G156 akıcılık düzeltmesi bütün mağazalarda (Emre: "derhal tüm oyun ve uygulamalarımıza yapalım… derhal mağazalara")
G140 ses katmanı geri alındı (ses-kurtarici v8, iOS/Android dış ses denetimi yok). Malazgirt 2.5.10'da Emre doğruladı ("oldu").
- **App Store incelemesinde (WAITING_FOR_REVIEW):** Malazgirt 2.5.10, Kaptan Mecit 1.8.2, Champion Battle Manager 4.28.8 (170), Yaşam Rehberi 1.7.10, Nutuk Salonu 1.2.12, Karagöz ile Hacivat (Tulpar) 1.1.11, Yokuş Yolu 1.0.12, Kurt Yolu 1.6.11, Tamga Yolu 1.0.10, Yel Kanadı 1.0.12, Dönen Sofra 1.1.9, Kervan Yolu 1.3.28.
- **TestFlight'ta (App Store'da henüz yok ya da ret dosyası açık; tek tek ele alınır):** Ayaz 1.2.2, Demir Kağnı 1.0.4, Denge 1.0.4, Gökalp 1.1.3, Hisar 1.3.12, Kırmızı Yalı 1.4.2, Legend Heads 1.6.3, Topçular 1.5.3.
- **Google Play'e kendiliğinden yüklendi:** hepsi; Yokuş Yolu ve Yel Kanadı hariç (ANDROID_KEYSTORE_B64 sırrı yok, Emre'nin anahtarı bekleniyor).
- Onay gelince her ürünün store/SON-SURUM'u güncellenir.

## 19 Aralık 2026 akşam: 38 kuralı (G146, 23'ün yerine) derlemeleri (Emre'nin kararı)
Gün içinde 23 kuralıyla gönderilen sürümler App Store incelemesinde (WAITING_FOR_REVIEW): Malazgirt 2.5.2, Tulpar 1.1.6, Kurt Yolu 1.6.6, Tamga Yolu 1.0.5, Yel Kanadı 1.0.6, Yokuş Yolu 1.0.7, Dönen Sofra 1.1.3, KM 1.7.29. İncelemedeki sürüme dokunulmadı.
38'li sürümler TestFlight'ta (onay gelince ya da incelemeden çekilince gönderilir): Malazgirt 2.5.3, Tulpar 1.1.7, Legend Heads 1.5.3, Hisar 1.3.8, Yokuş Yolu 1.0.8, Yel Kanadı 1.0.7, Kurt Yolu 1.6.7, Tamga Yolu 1.0.6, Dönen Sofra 1.1.4, Demir Kağnı, Kervan Yolu 1.3.24 (1.3.22 yayında; incelemede sürüm yok), CBM 4.28.6 (champion-beta).
Google Play'e kendiliğinden yüklendi: Malazgirt, Tulpar, Legend Heads, Hisar, Kurt Yolu, Tamga Yolu, Dönen Sofra, Demir Kağnı, Kervan Yolu. Yokuş Yolu ve Yel Kanadı: yükleme anahtarı yok.

## 19 Aralık 2026: 23 kuralı (G146) sürümleri derlendi (Emre'nin onayı)
TestFlight'a yüklendi (App Store incelemesine gönderim Emre'nin cihaz denetiminden sonra): Malazgirt 2.5.2, Tulpar 1.1.6, Legend Heads 1.5.2, Hisar 1.3.7, Yokuş Yolu 1.0.7, Yel Kanadı 1.0.6, Kurt Yolu 1.6.6, Tamga Yolu 1.0.5, Dönen Sofra 1.1.3, Demir Kağnı 1.0.0, Kaptan Mecit 1.7.28, CBM 4.27.12 (154), Kervan Yolu 1.3.23 (yalnız TestFlight; 1.3.22 App Store incelemesinde).
Google Play'e kendiliğinden yüklendi (play-yukle, en ileri kanal): Malazgirt, Tulpar, Legend Heads, Hisar, Kurt Yolu, Tamga Yolu, Dönen Sofra, Demir Kağnı, Kervan Yolu 1.3.23.
Play'e gitmeyenler: Yokuş Yolu ve Yel Kanadı (yükleme anahtarı yok, Emre'nin Mac'indeki anahtar bekleniyor); KM 1.7.28 ve CBM 4.27.12 AAB'leri `builds` dalında, Play Console'a sayfa içinden yüklenecek.

## 18 Aralık 2026 öğleden sonra: bayrak düzeltmesi bütün mağazalarda (Emre'nin onayı)
Türk bayrağı 2893 cetveline birebir (HUKUK H15) giren ürünler yeni sürümle gönderildi:
- Kervan Yolu 1.3.20: App Store (141) WAITING_FOR_REVIEW; Google Play üretim 1.3.20 (19) incelemede; Quest APK hazır, `META_APP_SECRET` eklenmediği için Meta'ya yüklenmedi.
- Nutuk Salonu 1.2.8: App Store (20) WAITING_FOR_REVIEW; Google Play kapalı test 1.2.8 (12) incelemede.
- Yaşam Rehberi 1.7.1: App Store (64) WAITING_FOR_REVIEW (başka oturum gönderdi); Google Play'de önceki sürüm incelemede, onay gelince play-yukle yeniden çalıştırılır.
- Denge: mağazada değil, düzeltme main'de.
Onay gelince her ürünün store/SON-SURUM'u güncellenir.

## 17 Aralık 2026 akşam: Google Play otomatik (G141, bütün ürünler)

Play'e yükleme artık anahtarsız ve insansız: her repoda `.github/workflows/play-yukle.yml` + `araclar/play-yukle.py` (kaynak `ortak/play/`). Android derlemesi main'de bitince builds dalındaki imzalı AAB ürünün en ileri kanalına gider (üretim varsa üretim, yoksa kapalı test). `mranduv-play-yayin` hizmet hesabına Play Console'da hesap düzeyinde yayın izni verildi (finans ve sipariş yok).
İlk otomatik gönderim (17 Ara): Malazgirt 2.5.1 (25) üretim; Yaşam Rehberi 1.6.10 (39), Dönen Sofra 1.1.2 (25), Nutuk Salonu 1.2.7 (11), Kırmızı Yalı 1.3.4 (6), Legend Heads 1.5.1 (8) kapalı test (alpha); Kurt Yolu 1.6.5 (13) dahili.
İmza sırrı eksik (paket imzasız çıkıyor): Yokuş Yolu, Tamga Yolu, Tulpar, Yel Kanadı; Hisar, Topçular, Gökalp, Demir Kağnı'nın Android iş akışında imza adımı da yok. Anahtarı Mac'te bulunanlar: Tulpar (Belgeler/tulpar/imza-anahtari), Yel Kanadı ve Hisar (İndirilenler/…-imza-anahtari), İndirilenler'de bir ANDROID_KEYSTORE_B64.txt (hangi ürün olduğu belirsiz). Yokuş Yolu, Tamga Yolu, Topçular anahtarı bulunamadı.

## 17 Aralık 2026 akşam: 10 güncelleme App Store incelemesinde (Emre'nin onayı: "TestFlight'takileri beğendim, mağazaya ver")

Malazgirt 2.5.1 (40), Kervan Yolu 1.3.19 (140), Yokuş Yolu 1.0.6 (16), Yaşam Rehberi 1.6.10 (62), Dönen Sofra 1.1.2 (68), Tamga Yolu 1.0.4 (10), Nutuk Salonu 1.2.7 (19), Karagöz ile Hacivat 1.1.5 (14), Yel Kanadı 1.0.5 (13), Kurt Yolu 1.6.5 (28): hepsi WAITING_FOR_REVIEW (asc_hepsi ile doğrulandı). Kaptan Mecit 1.7.26 ve CBM 4.27.10 zaten incelemede (1.7.27 bekler). Onay gelince her ürünün store/SON-SURUM'u güncellenir.

## 12 Aralık 2026 öğlen (App Store durumu asc_hepsi ile okundu: 12 ürün yayında)

| Ürün | main | App Store | Google Play | Sıradaki adım |
|---|---|---|---|---|
| Malazgirt Akıncıları | 2.4.0 | 2.4.0 yayında | 2.4.0 üretimde (11 Ara) | ✓ güncel |
| Kaptan Mecit | 1.7.29 | 1.7.27 yayında; **1.7.29 (78) incelemede** (19 Ara, Emre onayı; 1.7.28 incelemeden geri çekildi) | kapalı test (Alpha): **1.7.29 (45) etkin** | store/SON-SURUM 1.7.29. 1.7.30 beta'da (G149 maç ekranı paketi), TestFlight'a gidiyor. Türk bayrağı yalnız sistem emojisi (H15 kapsamı dışı) |
| Nutuk Salonu | 1.2.5 | 1.2.5 yayında | dahili 1.2.5 (10 Ara) | App Store 1.2.5 (yeni simge) sıradaki derlemede |
| Kervan Yolu | 1.3.19 | 1.3.12 App Store incelemesinde (15 Ara); 1.3.19 TestFlight'ta (17 Ara, derleme 140, test ekibine açık); Quest 1.3.19 Meta LIVE'a yüklendi | 1.3.17 (kod 18) üretim kanalında, durum completed (17 Ara API okuması); Play yüklemesi artık otomatik (play-yukle.yml) | Emre TestFlight'ta 1.3.19'u deneyince Android 1.3.19 → Play otomatik; App Store onayı gelince 1.3.19 gönderilir; SON-SURUM güncellenir |
| Kurt Yolu | 1.6.3 | 1.6.3 yayında | dahili 1.6.3 (10 Ara) | App Store güncel (12 Ara) |
| Tulpar (Karagöz ile Hacivat: Gök Yolu) | 1.1.14 | 1.1.12 yayında; **1.1.13 App Store incelemesinde** (27 Ara); 1.1.14 onay gelince gönderilir | kapalı test (alpha) **1.1.14 (11) incelemede** (27 Ara); üretim erişimi başvurusu 27 Ara'da gönderildi (Google ≈7 gün); Tam Sürüm `com.anduv.tulpar.tamsurum` 1,99 $ etkin | 1.1.13 onayı → 1.1.14 App Store'a; Play üretim onayı → üretime |
| Yaşam Rehberi | 1.6.2 | 1.6.3 yayında | dahili 1.6.2, kapalı taslak | App Store güncel (12 Ara) |
| Tamga Yolu | 1.0.2 | 1.0.2 yayında | 1.0.2 (7) kapalı test incelemede (12 Ara; Testers Community grubu, 177 ülke) | App Store güncel; Play ilk inceleme bekleniyor |
| Champion Battle Manager | 4.28.5 | 4.27.11 yayında; **4.28.5 (160) incelemede** (19 Ara, Emre onayı; 4.27.12 incelemeden geri çekildi) | kapalı test (Alpha): **4.28.5 (69) etkin** | Steam: mağazada henüz yok. Türk bayrağı yalnız sistem emojisi (H15 kapsamı dışı) |
| Yokuş Yolu | 1.0.5 | 1.0.4 yayında; **1.0.5 (14) App Store incelemesinde** (12 Ara, Emre onayı: gerçek motor sesi, kuşlar, akçe/çarpma kayıtları, toprak katmanları, Rehberi atla) | kapalı test 14 gün tamam; **üretim erişimi başvurusu 27 Ara gönderildi** (Google cevabı ~7 gün); Testers Community grubu, 178 ülke, içerik PEGI 3, Tam Sürüm ürünü etkin | cihaz denemesinden sonra 1.0.5 incelemeye |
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
