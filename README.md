# Tamga Yolu

Bir Mr. Anduv! yapımıdır.

Kurt Yolu'nun dünyasında geçen, karo karo yürünen, yoldaş toplanan ve tamga kazanılan bir yol oyunu.
Kahraman (Temür ya da Aybike) Dede Korkut'tan bir yoldaş seçer: kurt yavrusu **Bozbörü** (Gök), arslan yavrusu **Arslancık** (Od) ya da tay **Aktay** (Yel). Gök yeli yönetir, yel odu söndürür, od göğü tutuşturur; Tarhan hep seninkine üstün olanı alır.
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
  acilis.js    Yeşil Oba ve Kayın Ormanı
  ileri.js     sonraki çağların kişileri
  menuler.js   menü, yoldaşlar, özet, heybe, Bitig, yiğit kartı, bedesten
  baslik.js    başlık ve Dede Korkut'un karşılaması
  ses.js       çip sesleri ve ezgiler (hepsi kodla)
araclar/       otomatik doğrulama ve oynanış testleri (Playwright)
```

## 1. bölüm (Yellow sırasıyla)
Ak Oba (Pallet) → Dede Korkut'un otağı (yoldaş seçimi, Tarhan ile ilk savaş) → Bozkır Yolu (1. yol) →
Yeşil Oba (Viridian: pazardan Dede Korkut'un emaneti, kilitli tamga otağı, yolu kesen yaşlı) → emanet teslim, Bitig ve kement →
Kayın Ormanı (Viridian Ormanı: arıcılar, İpekçik → Koza → İpek Kelebeği) → Orhun Obası (Pewter) →
Basat'ın Tamga Otağı (YER TAMGASI) → Kızılkaya Yolu (Tarhan ile ikinci savaş, Kara Tümen) → bölüm sonu.

## Yol haritası: sekiz tamga, üç çağ
Oyun tarihin akışıyla ilerler: İslam öncesi bozkır ve mitoloji → geçiş çağı → Türk-İslam sentezi.
Yapılar da çağla değişir: yurt ve otağ → taş kentler → kümbet, kervansaray, darüşşifa.

| Pokémon RBY'deki işlev | Tamga Yolu karşılığı |
|---|---|
| Profesör Oak | Bilge Dede Korkut (iki çağın arasındaki köprü) |
| Rakip Gary | Tarhan (hep seninkine üstün yoldaşı alır; Kurultay'ın şampiyonu olur) |
| Team Rocket / Giovanni | Kara Tümen / Karaçor Han (son tamga liderinin de kendisi) |
| Poké Ball / Pokédex | Kement / Bitig |
| Pokémon Center / Mart | Otacı yurdu ve pazar → sonraki çağda Darüşşifa ve bedesten |
| Yolu kapatan Snorlax | Uyuyan Tepegöz; Dede Korkut'un kopuzuyla uyanır |
| Lavender hayalet kulesi + Silph Scope | Balballar Ovası'nda Erlik gölgeleri + Kam aynası (kuzgu) |
| HM'ler (Cut/Surf/Strength/Fly) | Töre bilgileri: KES, YÜZ, İT, UÇ (Tulpar ile) |
| Bisiklet | Binek at |
| Safari Zone | Sürek avı bozkırı |
| Efsanevi kuşlar | Karakuş, Zümrüdüanka, Hüma |
| Mewtwo / Mew | Evren / Ak Geyik |
| Elite Four | Kurultay: Kam, Ozan, Alp, Bilge |

1. **Orhun Obası** – Basat – YER (yapıldı)
2. **Ergenekon** – Demirci Kayan – DEMİR (yapıldı: iki katlı karanlık mağara, Kara Tümen başbuğu, eriyen demir duvar, Kanat/Pul taşı seçimi, Ergenekon Vadisi, Tarhan ile 3. savaş, Demirci Obası)
3. **İdil** – Aysu Hatun – SU (yapıldı: kayıkçı, Beş Yiğit Köprüsü ve altın külçe, Tarhan ile 4. savaş, kalan yavrunun hediye edilmesi, eski olta ve Balıkçık → İdil Ejderi, Kıyı Yolu, Bilge Kayra ve gemi belgesi)
4. **Ötüken Ormanı** – AĞAÇ
5. **Balballar Ovası** – KARA (Erlik gölgeleri, kam aynası)
6. **Kaşgar** – geçiş çağı: ilk kümbetler, Hoca, Derviş ve Ahi Usta burada belirmeye başlar – GÖK
7. **Malazgirt Ovası** – akıncılar – YEL
8. **Karaçor Han'ın sarayı** – OD

`src/ileri.js`: sonraki çağların kişileri (Hoca ve eşeği, Derviş, Ahi Usta); kendi bölgelerine yerleştirilecek.

## Savaş kuralları (birinci nesil gibi)
- SALDIRI / SAVUNMA / ÖZEL / HIZ. OD, SU, AĞAÇ ve GÖK hamleleri ÖZEL'i, diğerleri SALDIRI ve SAVUNMA'yı kullanır.
- Durumlar: uyku, zehir, yanık (saldırı yarıya iner), felç (hız dörtte bire iner, bazen kıpırdayamaz), donma, sersemlik.
- Öğreti taşları (TM): tamga liderleri verir, pazarlarda satılır; bir kez kullanılır.
- Ağıl sandığı (Pokémon'daki bilgisayar kutuları): Otacı yurtlarında.

## Mağazalar
App Store, Google Play, Meta Quest (Horizon Store), Steam (Windows/Mac/Linux); her birinde 1,99 USD. Ayrıntı: `YAYIN-DURUMU.md`.

## Sırada
- Ergenekon mağarası ve 2. tamga, ağıldan yoldaş alma, takma ad
- Capacitor ile iOS / Android paketleri (Kurt Yolu'ndaki kurulumla aynı), Steam ve Quest için masaüstü/VR kabuğu
