# Tamga Yolu

<!-- mr-anduv:bas -->
> **Yoldaşını seç, Bitig'i doldur, sekiz tamgayı topla. Mr. Anduv! evren kitabı da bu depoda. iOS ve Android.**
>
> [App Store](https://apps.apple.com/tr/app/id6836187844) · [Gizlilik](https://emreanduv.github.io/tamga-yolu/gizlilik.html) · [Bütün oyunlarımız](https://emreanduv.github.io/)
>
> Fiyat: 1,99 $ (ücretsiz indirme + oyun içinde Tam Sürüm), reklamsız. *Bir Mr. Anduv! yapımıdır.*
<!-- mr-anduv:son -->

Bir Mr. Anduv! yapımıdır.

Kurt Yolu'nun dünyasında geçen, karo karo yürünen, yoldaş toplanan ve tamga kazanılan bir yol oyunu.
Kahraman (Temür ya da Aybike) Dede Korkut'tan bir yoldaş seçer: kurt yavrusu **Bozbörü** (Gök → Gökbörü → Akbörü), al tay **Altay** (Od → Yağız → Kırat) ya da **Atmaca** (Yel → Sungur → Tuğrul). Gök yeli yönetir, yel odu söndürür, od göğü tutuşturur; Tarhan hep seninkine üstün olanı alır. Arslancık soyu ile Yelatı/Tulpar artık yabanide yakalanır (Arslancık: Ötüken çevresi; Arslan ve Yelatı: Sürek Yolu; Arslan: Kurultay Yolu).
Seçtiği yoldaş haritada peşinden gelir; konuşunca hâlini anlatır.

## Çalıştırma
```bash
npm install
npm run dev      # tarayıcıda oyna
npm run build    # dist/index.html: tek dosya, her şey içinde
```
Kontroller: oklar/WASD, A = Z/Boşluk, B = X (basılı tutunca koşar), Menü = Enter. Oyun kolu ve dokunmatik tuşlar da çalışır.

## Klasörler
```
src/
  main.js      açılış
  motor.js     döngü, giriş (klavye/dokunma/oyun kolu), sahne yığını, diyalog ve seçim kutuları
  grafik.js    karolar, binalar (yurt, otağ, Darüşşifa, bedesten, tamga otağı), kişiler, yazı
  cizimler.js  Kurt Yolu ile ortak piksel çizimler
  veri.js      9 tip, 53 hamle, 45 yaratık, eşyalar
  savas.js     sıra tabanlı dövüş, kementle yakalama, deneyim, yeni hamle, dönüşüm
  dunya.js     harita: yürüme, peşinden gelen yoldaş, eğiticiler, uzun ot, basamaktan atlama
  haritalar.js haritalar ve hikâye (1. bölüm)
  bolum2.js    Ergenekon bölümü
  bolum3.js    İdil bölümü
  bolum4.js    İtil Limanı bölümü
  bolum5.js    Kaya Tüneli, Balballar, Ötüken
  bolum6.js    Kurgan, KARA tamgası, Tepegöz, Sürek Avı, YÜZ
  bolum7.js    Kaşgar, Kara Tümen kalesi, YEL tamgası
  bolum10.js   Korkut'un Yolu: 1923 basamak, efsaneler, Dede Korkut
  bolum9.js    Kurultay Yolu, Kurultay Mağarası, dört bilge, şampiyon Tarhan, Şeref Defteri, jenerik
  bolum8.js    Bilgi Evi (taşları canlandırma), Kartal Tüyü (uçuş), OD otağı, Karaçor Han
  acilis.js    Yeşil Oba ve Kayın Ormanı
  ileri.js     sonraki çağların kişileri
  menuler.js   menü, yoldaşlar, özet, heybe, Bitig, yiğit kartı, bedesten
  baslik.js    başlık ve Dede Korkut'un karşılaması
  ses.js       çip sesleri ve ezgiler (hepsi kodla)
araclar/       otomatik doğrulama ve oynanış testleri (Playwright)
```

## 1. bölüm
Ak Oba → Dede Korkut'un otağı (yoldaş seçimi, Tarhan ile ilk savaş) → Bozkır Yolu →
Yeşil Oba (pazardan Dede Korkut'un emaneti, kilitli tamga otağı, yolu kesen yaşlı) → emanet teslim, Bitig ve kement →
Kayın Ormanı (arıcılar, İpekçik → Koza → İpek Kelebeği) → Orhun Obası →
Basat'ın Tamga Otağı (YER TAMGASI) → Kızılkaya Yolu (Tarhan ile ikinci savaş, Kara Tümen) → bölüm sonu.

## Yol haritası: sekiz tamga, üç çağ
Oyun tarihin akışıyla ilerler: İslam öncesi bozkır ve mitoloji → geçiş çağı → Türk-İslam sentezi.
Yapılar da çağla değişir: yurt ve otağ → taş kentler → kümbet, kervansaray, darüşşifa.

1. **Orhun Obası** – Basat – YER ✔
2. **Ergenekon** – Demirci Kayan – DEMİR ✔
3. **İdil** – Aysu Hatun – SU ✔
4. **İtil Limanı** (KES bilgisi, binek at) – Toygar Bey – GÖK ✔ (çömlek bulmacası)
5. **Ötüken** (Kaya Tüneli, Büyük Pazar, evrim taşları, Kopuz Evi altında gizli yer, Karaçor Han, Kam Aynası, Karsak) – Aygül Hatun – AĞAÇ ✔
6. **Balballar Ovası** (3 katlı kurgan, Ruh Ata, Eski Kopuz; uyuyan Tepegöz; Sürek Avı; YÜZ ve sal; görünmez duvarlı otağ) – Karabuğa Bey – KARA ✔
7. **Kaşgar** (susamış nöbetçi ve kımız, 3 katlı Kara Tümen kalesi, Demir Anahtar, Tarhan 6, Karaçor Han 2, Kaşgar Hanı'nın Kar İyesi; ışınlanma taşlı otağ; geçiş çağı: Darüşşifa, bedesten, kümbet, Hoca, Derviş, Ahi) – Şahin Bey – YEL ✔
8. **Yeşil Oba'nın kilitli otağı** (Kaşgar'ın Bilgi Evi: Kanat Taşı → TAŞKANAT, Pul Taşı → PULCUK / KAYA KABUK; Kuşçu Baba'nın Kartal Tüyü; kaydıran oklu OD otağı, Karaçor Han ve ALAZ KURT, Kara Tümen dağılır) – Karaçor Han – OD ✔
9. **Kurultay** (Kurultay Yolu, Tarhan 7 ve tamga bekçisi; Kurultay Mağarası; Kurultay otağı; dört bilge: Ozan (SU), Alp (YER), Kam (KARA), Bilge (GÖK); şampiyon Tarhan; Şeref Defteri; jenerik) ✔
10. **Korkut'un Yolu** (oyun sonrası): Dede Korkut'un otağından açılan 1923 basamak. 20 kat; her 25 basamakta bir yiğit, her 100 basamakta eski bir tanıdık (tamga beyleri, Karaçor, bilgeler, Tarhan...), her katın sahanlığında Otacı. Efsaneler: 552 Ak Geyik, 777 Hüma, 1071 Zümrüdüanka, 1299 Alaz Kurt, 1453 Evren. 1923. basamakta Dede Korkut ✔

`src/ileri.js`: sonraki çağların kişileri (Hoca ve eşeği, Derviş, Ahi Usta); kendi bölgelerine yerleştirilecek.

## Dil
- Her açılışın ilk ekranı dil seçimi (TÜRKÇE / ENGLISH); son seçim imleçte hazır bekler.
- Oyun Türkçe yazılır; `src/dil.js` ekrana çıkan her metni `src/dil-en.json` sözlüğünden çevirir (şablonlar {0} yer tutucularıyla desen olarak eşlenir). "Bir Mr. Anduv! yapımıdır." imzası her dilde aynı kalır.
- Yeni metin eklenince sözlüğü güncellemek için: `araclar/ceviri/` altındaki çıkarıcı (kaynak metinleri listeler) ve çeviri dosyaları.

## Oyuncu rehberi (Kurt Yolu 1.1 ile aynı paket)
- İlk karşılaşmada ipucu kartları (ANLADIM / REHBERİ KAPAT), başlıkta ve MENÜ → AYARLAR'da NASIL OYNANIR.
- AYARLAR: ses, puan ver (yalnız telefonda; 1. ve 4. tamgada ve şampiyonlukta, en çok iki kez sorulur), arkadaşına öner, bize yaz (sürüm ve ilerleme hazır yazılı e-posta), verilerimi sil.

## Savaş kuralları
- SALDIRI / SAVUNMA / ÖZEL / HIZ. OD, SU, AĞAÇ ve GÖK hamleleri ÖZEL'i, diğerleri SALDIRI ve SAVUNMA'yı kullanır.
- Durumlar: uyku, zehir, yanık (saldırı yarıya iner), felç (hız dörtte bire iner, bazen kıpırdayamaz), donma, sersemlik.
- Öğreti taşları: tamga liderleri verir, pazarlarda satılır; bir kez kullanılır.
- Ağıl sandığı: Otacı yurtlarında.

## Mağazalar
App Store, Google Play, Meta Quest (Horizon Store), Steam (Windows/Mac/Linux); her birinde 1,99 USD. Ayrıntı: `YAYIN-DURUMU.md`.

## Sırada
- Ergenekon mağarası ve 2. tamga, ağıldan yoldaş alma, takma ad
- Capacitor ile iOS / Android paketleri (Kurt Yolu'ndaki kurulumla aynı), Steam ve Quest için masaüstü/VR kabuğu
