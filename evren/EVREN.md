# Mr. Anduv! Evren Kitabı

Bütün Mr. Anduv! oyun ve uygulamalarının ortak evreni. Tek kaynak budur. Yeni bir karakter, yaratık, yer ya da hikâye önce buraya yazılır, sonra oyuna girer. (Başlangıç: 11 Kasım 2026, Emre'nin kararıyla.)

## 1. Ana fikir: Kaynak → Oyun/Çizim → Kaynak

Japonların "media mix" düzenini kendi kaynağımızla kuruyoruz. Merkezde para değil karakter ve hikâye durur:

1. **Kaynak:** Türk ve Türk-İslam tarihi, destanları, halk inançları, hayvanları, yerleri.
2. **Eser:** Bu kaynaktan oyun, piksel çizim, kısa çizgi film, çıkartma, kart, çocuk kitabı.
3. **Geri dönüş:** Eser, oyuncuyu kaynağa geri götürür (Bitig yazıları, "Biliyor muydun?" notları, mağaza metinleri). Oyuncu Dede Korkut'u bir oyunda tanır, kitabını merak eder.

Her ürün ötekinin kapısıdır: bir oyunda tanınan karakter başka oyunda da karşına çıkar.

Tema yazıyla söylenmez, hissettirilir. Ekranda "milli", "yerli", "kültürümüz" gibi sözler yazmaz; oyuncu bunu kendisi duyar.

## 2. Zaman çizgisi ve oyunlar

Evren bozkırdan Anadolu'ya, oradan 1923'e uzanan tek bir yoldur. Her oyun bu yolun bir durağıdır.

| Çağ | Oyun | Yeri |
|---|---|---|
| Efsane çağı (Ötüken, Ergenekon, Altay) | Kurt Yolu, Tamga Yolu, Tulpar | Temür ile Bozbörü; tamgaları toplayan yolcu; kanatlı tay Tulpar |
| Anadolu'nun kapısı (1071) | Malazgirt Akıncıları | Akıncılar |
| Osmanlı | Topçular | Rumeli'den Viyana'ya seferler |
| İstanbul, Boğaz | Kırmızı Yalı | Yalıda üç gece |
| Cumhuriyet (1919–1923 ve sonrası) | Nutuk Akışı | Özgün metinler |
| Bugün | Kaptan Mecit, Champion Battle Manager, Legend Heads | Futbol; Keloğlan |
| Zamansız (halk inançları) | Hisar: Kara Gece | Anadolu gecesinin yaratıkları |
| Yol arkadaşı uygulama | Yaşam Rehberi | Meal ve gündelik hayat |

**İmza:** Her oyunda 1923 (bölüm, basamak ya da sayı) ve "Bir Mr. Anduv! yapımıdır.".

## 3. Ortak karakterler

Aynı ad, aynı görünüş, aynı kişilik. Bir oyunda değişirse burada da değişir.

- **Dede Korkut:** Evrenin anlatıcısı ve bilgesi. Kopuzlu, ak sakallı. Öğüt verir, hükmetmez. (Tamga Yolu'nda 1923 basamağın sonunda; başka oyunlarda anlatıcı ya da yardım ekranının sesi olabilir.)
- **Temür ve Bozbörü:** Kurt Yolu'nun kahramanı ve kurt yoldaşı. Bozbörü, Tamga Yolu'nda yoldaş türü olarak da yaşar (Bozbörü → Gökbörü → Akbörü).
- **Tulpar:** Kanatlı tay. Tulpar oyununun yoldaşı, Tamga Yolu'nda yakalanabilen tür.
- **Keloğlan:** Legend Heads'in kahramanı. Kurnaz, iyi kalpli, kel.
- **Tepegöz:** Dede Korkut'tan. Legend Heads'in final rakibi, Hisar'da düşman, Tamga Yolu'nda tür.
- **Yelbegen:** Yedi başlı dev. Tulpar'da her 25 bölümde bir, Tamga Yolu'nda tür.
- **Karakoncolos, Albastı, Erlik Gölgesi, Şahmeran:** Halk inançlarının varlıkları. Hisar ve Tamga Yolu'nda ortak.
- **Tarhan:** Tamga Yolu'nun rakibi. Kibirli ama sonunda dost olur.

## 4. Yaratık ve hayvan listesi

Tek kaynak: emreanduv/emreanduv-tamga-yolu `src/veri.js` → `YARATIK`. Başka bir oyuna hayvan ya da yaratık girecekse ad, renk ve Bitig yazısı oradan alınır. Çizimler `src/cizimler.js` ve `src/cizimler2.js` (palet `P`).

Şu an 86 tür:

- **Yoldaşlar (üç yol):** Bozbörü, Gökbörü, Akbörü (kurt); Altay, Yağız, Kırat (at); Atmaca, Sungur, Tuğrul (kuş).
- **Evcil ve gündelik:** Van Kedisi, Ankara Kedisi, Kangalcık, Kangal, Malaklıcık, Malaklı, Tazı, Kuzucuk, Koçbaşı, Tiftikçik, Ankara Keçisi, Kazcık, Kars Kazı, Eşek, Buğra (deve).
- **Bozkır ve dağ:** Bozayı, Pars (Anadolu parsı), Karsak, Ceylan, Sarlık, Arslancık, Arslan, Ulu Arslan, Tosbağa.
- **Kuşlar:** Doğancık, Karakuş, Leylek, Akturna, Hüdhüd, Kelaynak, Baykuşçuk, Boz Baykuş.
- **Su:** Balıkçık, İdil Ejderi, Hamsi.
- **Böcek ve ağaç:** İpekçik, Koza, İpek Kelebeği, Balarısı, Fidancık, Ulu Çınar.
- **İyeler ve halk inançları:** Orman/Su/Kaya/Od/Kar/Körük İyesi, Alkarısı, Albastı, Karakoncolos, Karabasan, Erlik Gölgesi, Şahmeran, Tepegöz, Yelbegen.
- **Efsaneler:** Alaz Kurt, Evren, Ak Geyik, Zümrüdüanka, Hüma, Tulpar, Yelatı.

Sıradaki adaylar (yazılı kaynağı ya da gerçek karşılığı var): Akbaş, Tekir, Kumru, Sığın, Mersin balığı, Kızıl geyik, Kırgız atı, Ala Geyik, Simurg yavrusu.

## 5. Kaynaklar

Yazılı kaynağı olmayan şey "eski Türk inancı" diye sunulmaz.

- **Destanlar:** Oğuz Kağan, Ergenekon, Bozkurt (Göktürk), Manas, Dede Korkut Kitabı, Alpamış, Köroğlu.
- **Yazıtlar ve eserler:** Orhun (Göktürk) yazıtları, Divanü Lugati't-Türk, Kutadgu Bilig, Atabetü'l-Hakayık, Yunus Emre Divanı, Seyahatname, Nutuk.
- **Halk anlatıları:** Nasreddin Hoca, Keloğlan masalları, iye inançları, albastı, karabasan, karakoncolos.
- **Tarih:** Göktürkler, Uygurlar, Karahanlılar, Selçuklular (1071), Osmanlı, Kurtuluş Savaşı ve Cumhuriyet. Tarihî bilgi güvenilir kaynaktan doğrulanır (Vikikaynak, TDK, kurum yayınları).
- **Hayvanlar ve yerler:** Türkiye'nin yerli ırkları ve endemik türleri, Türk dünyasının coğrafyası (Altay, Ötüken, İdil, Kaşgar, Anadolu).

## 6. Saygı kuralları

- **Peygamberimiz, ehl-i beyt ve sahabe tasvir edilmez:** yüz, beden, ses taklidi, konuşma balonu yok.
- **Kutsal varlık, mekân ve eşya** (Burak, Kâbe, Kur'an, mescit) dövüşmez, yakalanmaz, satılmaz, hasar görmez, oyuncak olmaz. Gerekirse adı anılmadan bir ışık ya da his olarak yer alır. Örnek: Tamga Yolu'nun 1923. basamak gecesinde göğe doğru sessizce yükselen ışık.
- **Ayet ve hadis uydurulmaz,** değiştirilmez. Alıntı varsa kaynağı ve meali bellidir.
- **Tanrı tasvir edilmez.** Gök Tanrı, Umay, Ülgen gibi kutsal sayılan varlıklar da beden olarak çizilmez, izleriyle (ışık, rüzgâr, kuş gölgesi) hissettirilir.
- **Efsane efsane olarak, tarih tarih olarak sunulur.** Tarihî kişiler (Alparslan, Fatih, Atatürk) karikatürleştirilmez; sözleri özgün metinden alınır.
- **Karşı taraf aşağılanmaz.** Bizans askeri, sefer kalesi, rakip takım düşman olabilir ama alay konusu olmaz.
- **Dış efsaneler** (Legend Heads'teki Zeus, Thor, Anubis gibi) yalnız konuk ya da rakip olarak, kendi kültürlerine saygıyla yer alır. Evrenin merkezine Türk ve Türk-İslam kaynağı konur.

## 7. Eserden esere taşıma

Her yeni içerik şuna bakılarak yapılır: "Bu karakter başka nerede yaşayabilir?"

- Piksel çizimler ortak: Tamga Yolu ve Kurt Yolu paleti (`P`).
- Reklam panoları: yalnız Mr. Anduv! ortak pano seti (emreanduv/kaptan-mecit `km3/veri/takimlar.json` → `"panolar"`).
- Çıkabilecek eserler: kısa çizgi film bölümleri (sesleri Emre), çıkartma paketi, Bitig kart oyunu, çocuk kitabı, Kaptan Mecit/CBM'de maskot ve tribün pankartı.

## 8. Yeni öğe ekleme sırası

1. Kaynağını yaz (hangi destan, yazıt, inanç ya da gerçek hayvan).
2. Saygı kurallarına uyuyor mu bak.
3. Bu dosyaya ekle (ad, görünüş, kişilik, hangi oyunlarda).
4. Oyuna ekle; İngilizce adı ve yazısı da eklenir.
5. Bütün repolardaki CLAUDE.md kuralı aynı kalır; liste burada büyür.
