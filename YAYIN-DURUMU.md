# Tamga Yolu — Yayın durumu

**Fiyat: her mağazada 1,99 $ (ücretsiz indirme + oyun içinde tek seferlik Tam Sürüm `com.anduv.tamgayolu.tamsurum`).** Reklam yok.

| Mağaza | Paket | Derleme | Son adım (Emre) |
|---|---|---|---|
| App Store (iPhone/iPad) | `com.anduv.tamgayolu` | Actions → "iOS (App Store Connect / TestFlight)" (Kurt Yolu ile aynı Apple anahtarı: `ASC_KEY_P8` sırrı) | App Store Connect'te uygulama kaydı, fiyat 1,99 USD, incelemeye gönder |
| Google Play | `com.anduv.tamgayolu` | Actions → "Android", hedef `play` (.aab) | Play Console'da uygulama, ücretsiz indirme + uygulama içi Tam Sürüm 1,99 $ (`com.anduv.tamgayolu.tamsurum`), imzalı .aab yükle |
| Meta Horizon Store (Quest) | `com.anduv.tamgayolu` | Actions → "Android", hedef `quest` (.apk, yatay pencere) | Meta geliştirici hesabında uygulama, fiyat 1,99 USD, .apk yükle |
| Steam (Windows/Mac/Linux) | — | Actions → "Masaüstü (Steam ...)" | Steam Direct ücreti (oyun başına 100 USD, satış 1.000 USD'yi geçince geri ödenir), AppID, `steam/README.md` |
| Apple Watch / Wear OS | — | — | Tam oyun saatte oynanmaz; ileride ayrı yerel bir saat eşlikçisi (Bitig ve adım sayarla yumurta) yapılabilir |

- Gizlilik politikası: `store/gizlilik-politikasi.html` → yayında: https://claude.ai/artifact/QS4qyaWJbB1WojnegcF3iC (Paylaş menüsünden herkese açık yapılmalı)
- Mağaza metinleri: `store/magaza-metinleri.md`
- Görseller: `npm run gorseller && npm run ikonlar`
- iOS/Android projelerini sıfırdan kurmak: `npx cap add ios && npx cap add android && python3 araclar/yerel-yamalar.py`
- Testçiler: TestFlight ve Google Play kapalı test listeleri (Kurt Yolu ile aynı kişiler)

## Depo
`emreanduv/emreanduv-tamga-yolu` (özel). Derleme akışları elle çalıştırılır (Actions → workflow_dispatch).

## Android yükleme (imza) anahtarı — KAYBETME
- `tamgayolu-upload.jks`, alias `tamgayolu`; şifre `SIFRE-OKU.txt` içinde. İkisi de git dışında, Emre'de saklı.
- CI'da otomatik imza: depoya iki sır eklenince (Settings → Secrets and variables → Actions) her Android derlemesi imzalı çıkar:
  - `ANDROID_KEYSTORE_B64`: `ANDROID_KEYSTORE_B64.txt` dosyasının içeriği
  - `ANDROID_KEYSTORE_SIFRE`: `SIFRE-OKU.txt` içindeki şifre
  Quest .apk'si zipalign + apksigner ile, Play .aab'si jarsigner ile imzalanır; çıktılar `builds` dalında birikir.
- Elle imzalama (sırlar yoksa): `builds` dalındaki imzasız `.aab`:
  `jarsigner -sigalg SHA256withRSA -digestalg SHA-256 -keystore tamgayolu-upload.jks paket.aab tamgayolu`
- 0.14.0 imzalı paketi hazır (sürüm kodu 1).

## iOS
`ASC_KEY_P8` sırrı bu depoya eklenmeli (Kurt Yolu'ndaki .p8 dosyasının içeriği; Settings → Secrets and variables → Actions). App Store Connect'te `com.anduv.tamgayolu` kaydı açılmalı. Sonra Actions → "iOS" çalışır ve TestFlight'a yükler.
