# Ayarlar eşliği: bütün oyun ve uygulamalar

Kaynak: Emre, 26 Aralık 2026: "ses açık kapalı, müzik açık kapalı, konuşma açık kapalı, efekt açık kapalı, ölçekler, yazı boyutları, çözünürlük, grafik ayarları gibi settings maddelerinin tüm oyun ve uygulamalarımızda benzer ya da aynı şekilde var olduğundan eksiksiz bir şekilde emin olalım."

**Araç:** `python3 ortak/ayar-esligi.py <repoların kökü> <mranduvos oyunlar/oyunlar.json>`
- Ürün listesi MrAnduvOS'unkiyle aynı.
- Her ürünün gönderilen dalında ayar satırlarını arar ve ortak çekirdeklerin kaynakla birebir aynı olup olmadığını denetler.
- ✗ ya da farklı çekirdek varsa çıkış 1 olur.

**Sınır:** Araç yazı ve dosya adı arar. Kaptan Mecit 3 (Godot) ile Uç Yurdu ve Kervansaray (Unity WebGL) satırları elle doğrulanır. Bir ✓ "satır var" demektir, "satır doğru çalışıyor" demek değildir. Her ürün bitince telefonda (390×844, 844×390) gözle bakılır.

## Hedef (her ürün aynı)
Ayarlar ekranı CBM düzeninde olur (G162): ortak `ayarlar.js`, Vazgeç ve "✔ Değişiklikleri kaydet".

Satırlar:
- **Oyun:** Dil, Tema (Sistem / Aydınlık / Koyu), Yazı boyutu, Ekran ölçeği, Müzik, Ses efektleri, Konuşmalar, Grafik, Bildirimler, Tam Sürüm.
- **Yardım:** Nasıl Oynanır, Arkadaşına öner, Diğer oyunlarımız, Puan ver, Bize yaz, Lisanslar ve kaynaklar, Verilerimi sil.

Seçenekli her satırda Otomatik bulunur (G163). Android geri tuşu oyunu sorusuz kapatmaz (G158).

**"Ekran ölçeği":** Bilerek ayrı tutuldu (26 Ara). Ekranı sayfa gibi yerleşen ürünlerde ayrı satırdır: CBM, KM, uygulamalar ve DOM menülü oyunlar. Bu satır sayfanın bütününü büyütür.
Bütün ekranı kaplayan tuval ya da 3B oyunlarda (Yel Kanadı, Unreal, Unity) ölçek zaten ekrana sığdırılarak hesaplanır. Ayrı bir ölçek satırı orada yalnız görüntüyü kırpar ya da küçültür. Bu oyunlarda okunurluğu Yazı boyutu satırı karşılar: menü ve açıklama yazıları büyür, sığmayan küçülür. Araç bu oyunlarda Ölçek hücresini ✗ gösterir; ürün satırına "tam ekran, Yazı boyutu karşılar" yazılır.

**"Çözünürlük":** Web ürünlerinde Grafik satırının piksel oranı koludur (G152). Ayrı satır yalnız masaüstü/Steam derlemesinde açılır (G166).

## Sıra
1. Mağazada yayında olanlar.
2. Reddedilip yeniden başvurulacaklar.
3. İlk başvurusu bekleyenler.

Her ürün bitince aynı gün iki mağazaya ve MrAnduvOS'a gider. MrAnduvOS saatte bir main'den kendiliğinden paketler.

## 26 Aralık 2026 ilk ölçüm
| Ürün | Dil | Tema S/A/K | Müzik | Efekt | Konuşma | Grafik | Ekran ölçeği | Yazı boyutu | Kaydet (G162) | Bildirim | Tam Sürüm | Verilerimi sil | Bize yaz | Lisanslar | Arkadaşına öner | Diğer oyunlar | Geri tuşu | çekirdek farkı |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Kervan Yolu (main, 157 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | grafik-ayar.js, ses-ayar.js |
| Malazgirt Akıncıları (main, 17 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Dönen Sofra (main, 7 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | — |
| Kaptan Mecit (main, 103 dosya) | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✗ | ✓ | ✗ | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | ✗ | — |
| Tamga Yolu (main, 74 dosya) | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | grafik-ayar.js |
| Kurt Yolu (main, 69 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Yokuş Yolu (main, 12 dosya) | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Yel Kanadı (main, 13 dosya) | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| Topçular (main, 16 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Karagöz Hacivat (main, 14 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| Legend Heads (main, 16 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Hisar: Kara Gece (main, 15 dosya) | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Demir Kağnı (main, 14 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | — |
| Gökalp (main, 14 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Kırmızı Yalı (main, 22 dosya) | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | — |
| Ayaz (main, 21 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | — |
| Yaşam Rehberi (main, 34 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | — |
| Nutuk Salonu (main, 19 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ | ✗ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | — |
| Denge (main, 9 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | ✗ | — |
| Mevzuat Rehberi (main, 7 dosya) | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | — |
| Champion Battle Manager (cbm4-kaynak, 98 dosya) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | ✓ | ayarlar.js |
| Uç Yurdu (webgl, 2 dosya) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | — |
| Kervansaray (webgl, 3 dosya) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ses-kurtarici.js |
| Kaptan Mecit Klasik (main, 31 dosya) | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | tam-surum.js |

Eksik hücre: 137 · kaynaktan farklı çekirdek: 6

### Elle doğrulanan: Unreal (Ayaz Unreal ve Kervan Modern aynı panel; ayaz-unreal main 638ff36, `Tur.cpp` AyarPaneli; Dell oturumu koddan okudu, 26 Ara)
- **Var:**
  - Dil (Türkçe / English; Otomatik yok, ama G163'e göre dil satırı Otomatik'ten muaf).
  - Yazı boyutu (Otomatik / Küçük / Normal / Büyük / Çok büyük).
  - Konuşmalar ("Telsiz anonsları").
  - Müzik (Mr. Anduv! FM aç/kapa).
  - Nasıl Oynanır (lisanslar içinde).
  - Sarsıntı ve titreşim.
- **Kısmen:** Ses tek aç/kapa; Ses efektleri ayrı satır değil.
- **Yok:** Tema, Ekran ölçeği, Grafik/çözünürlük, Bildirimler, Tam Sürüm, Değişiklikleri kaydet (G162).
- **Bekleyen:** Panel `Tur.cpp`'de, ayaz-unreal PR 42 aynı dosyayı değiştiriyor. Unreal'ın hedefi Klasik'in birebiri olduğundan eklenecek satırlar Klasik'le aynı tutulur. Dell, Emre'ye soruyor.
