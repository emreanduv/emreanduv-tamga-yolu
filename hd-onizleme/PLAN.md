# Tamga Yolu · Modern görünüm (HD) çalışma planı

Emre Japonya'dayken (12–19 Kasım 2026) her gün kendiliğinden ilerleyen iş. Emre "patron sensin, onay alma" dedi: adımlar sırayla yapılır, her çalışmada bir sonraki işaretsiz adım alınır.

**Temel karar:** Modern görünüm ayrı bir oyun değil, aynı oyunun ikinci yüzü. İleride Ayarlar'da "Klasik / Modern" seçeneği olacak; oyunun tamamı hazır olmadan bu düğme açılmaz. Klasik oyun (`src/`) bu çalışmada **değiştirilmez**; yalnız okunur ve verisi (`src/veri.js`, harita tanımları, `src/dil-en.json`) içe aktarılır.

**Emre'nin onayı (14 Kasım):** HD, 2D oyunun birebir 3D hâlidir. Senaryo, diyaloglar, haritalar, kişiler, yaratıklar, dövüş kuralları ve ilerleme klasik oyunla **aynı**; yalnız görüntü 2D'den 3D'ye geçer. HD'ye kendine özgü hikâye/içerik eklenmez; her şey klasik dosyalardan okunur (yeni içerik gerekiyorsa önce klasik oyuna ve evren kitabına girer). Önizlemedeki geçici sahneler (oba, uzun ot denemesi) 4. ve 5. adımda klasik haritalarla değişir.

**Yer:** `hd-onizleme/` (Vite + three.js, tek dosya derleme). Önizleme artifact'i: slug `4511272f-1b64-4560-abc5-51828c8e782c` (her yayından önce `get_artifact` ile güncel sürümü al, `publish_files` ile `dist/index.html`'i yayınla).

**Kurallar:** Evren kitabı (`evren/EVREN.md`) ve CLAUDE.md geçerli. İlk ekranda dil sorusu, "Bir Mr. Anduv! yapımıdır.", Türkçe + İngilizce. Ücretsiz/açık kaynak araçlar. Telefon (dik ekran, dokunmatik), klavye/oyun kolu ve WebXR (Quest) birlikte çalışır.

## Adımlar

- [x] 0. İlk önizleme: oba, Dede Korkut, Bozbörü, uzun otta Kazcık karşılaşması, WebXR (12 Kasım)
- [x] 1. Proje düzeni (12 Kasım): `main.js`'i modüllere böl (sahne, karakterler, giriş, diyalog, savaş, kamera, xr); klasik veriyi içe aktar (`../src/veri.js`: YARATIK, HAMLE, tip tablosu). Önizleme aynen çalışmaya devam etsin.
- [x] 2. Gerçek dövüş (13 Kasım): klasik oyunun dövüş kurallarıyla (hasar formülü, tip etkinliği, PP, seviye/deneyim) 3D dövüş. Hamle menüsü 4 hamle, DEĞİŞ, HEYBE (kement ile yakalama), KAÇ.
- [x] 3. Yaratık yapım kiti (14 Kasım, 114/114 tür): parçalardan (gövde, baş, burun/gaga, kulak/boynuz, kanat, kuyruk, bacak) türe göre kurulan düşük poligonlu modeller; renkler piksel çizimin paletinden. Önce 20 tür (yoldaşlar ve ilk bölümlerin yabanileri), sonra hepsi. Bitig'de 3D döndürülebilir görünüm.
  - [x] 3a (14 Kasım): kit (`src/kit.js`: dört ayaklı, kuş/yarasa, böcek, iye, kabuklu planları), ilk 20 tür + Bozbörü/Kazcık, Bozkır Yolu yabanileri uzun otta, Bitig 3D (`src/bitig.js`).
  - [x] 3b (14 Kasım, 2. çalışma): 57 tür daha (evrimler önce: Gökbörü/Akbörü, Yağız/Kırat, Sungur/Tuğrul, Yelatı/Tulpar, Arslan/Ulu Arslan, Kangal, Karsak ve üç taş biçimi…; sonra kalan dört ayaklılar, kuşlar, Ateş Böceği, Caretta). Toplam 79/114. Kite yeni parçalar: kanat (Tulpar), benek, geyik ve keçi boynuzu, gür/kürek kuyruk, hörgüç, uzun boyun/bacak, taç tüyü, baykuş, ışıklı kuyruk, yüzgeç.
  - [x] 3c (14 Kasım, 5. çalışma): kalan 35 tür yeni planlarla: balık (Balıkçık, Hamsi, İnci Kefali, Alabalık, Mersin, Yunus), yılan/ejder (Şahmeran, Kum Ejderi, Evren, İdil Ejderi, Van Gölü Canavarı), dev/insansı ruhlar (Tepegöz, Yelbegen, Alkarısı, Albastı, Karakoncolos, Gulyabani, Karabasan, Batakçın, Erlik Gölgesi), bitki (Orman İyesi, Fidancık, Ulu Çınar), ipek böceği zinciri, gök ruhları (Şimşekçik, Yıldırım İyesi, Bulutçuk), ocak takımı (Kalkancık, Örsçük, Körük İyesi), Zümrüdüanka, Hüma, Pulcuk. Saygı kuralları (EVREN.md) gözetilir.
- [x] 4. Haritadan 3D dönüştürücü (14 Kasım, 7. çalışma): klasik haritaların karo dizilerini (`karo`, `binalar`, `kisiler`, `gecis`) otomatik 3D'ye çevir (duvar/kaya, su, ağaç, uzun ot, yol, otağ/ev/tamga otağı). Ak Oba ve Bozkır Yolu ile başla.
- [x] 5. İlk oynanabilir dilim (16 Kas): Ak Oba → Bozkır Yolu → Kayın Ormanı → Orhun Obası, kişilerle konuşma (klasik diyaloglar), geçişler, Basat'la ilk tamga dövüşü, kayıt.
  - [x] 5a (15 Kas): klasik akış köprüsü. Klasik hikâye dosyaları (haritalar, açılış, 10 bölüm, başlık) HD'de olduğu gibi çalışıyor (`araclar/klasik-kopru.js`, `src/kopru/`, `src/akis.js`); dünya mantığı klasik `Dunya` yöntemleri. Yeni oyun/Devam, Dede Korkut'un karşılaması (TEMÜR/AYBİKE), Ak Oba tetiği, beşikten yavru seçimi, Tarhan ve Basat eğitici dövüşleri (eğitici takımı, akçe, kaybedilebilir), bayılınca anaya dönüş, klasik kayıt. Uçtan uca denendi: açılış → yavru → Tarhan; Basat dövüşü.
  - [x] 5b-1 (15 Kas, 2): başlat menüsü (klasik sıra: YOLDAŞ özet/sırala, BİTİG, YOL mektubu, HEYBE dünyada kullanma, yiğit kartı, KAYDET, AYARLAR dil) ve ağıl sandığı; klasik kurallar ve cümleler, klasik `esyaUygula`/`hamleOgret`/`donustur`. Açma: ekranda MENÜ, B/Esc/P, oyun kolunda Start.
  - [x] 5b-2a (15 Kas, 3): dövüşte klasik hamle unutturma (UNUTSUN / VAZGEÇ, hangisi) ve dövüş sonunda 3D dönüşüm (klasik `donusecek` kuralı, klasik cümleler; ışık hızlanarak yanıp söner, ak parlamayla yeni biçim, yeni biçimin seviye hamleleri). Dünyadaki yoldaş da yeni biçimiyle yürür. Deneme: `#donusum`.
  - [x] 5b-2b (15 Kas, 4): klasik dünya eylemlerinin 3D karşılıkları (`src/eylem3d.js`, kurallar klasik `Dunya`): HEYBE'den BİNEK AT (at sırtında, hızlı; içeride iner), ESKİ OLTA (elde olta, suda şamandıra, klasik balık dövüşü), KARTAL TÜYÜ (klasik uçuş); suda A ile SAL (kütük sal, salda yoldaş görünmez, karaya çıkınca bırakılır); KES ile fidan devrilip kaybolur; yerdeki eşyalar parıldayan kese, alınınca kaybolur. Deneme: `#eylem`.
  - [x] 5b-2 (16 Kas): dilimi baştan sona yürüyerek dene (Bozkır Yolu → Yeşil Oba pazarı, emanet, Bitig → Kayın Ormanı → Orhun Obası → Basat'ı yen, bölüm sonu ekranı); eşya toplama ve binek/olta/uçuş/fidan/sal gibi klasik eylemlerin 3D karşılıkları. Otomatik deneme: `node araclar/dilim-dene.mjs [klasör] [orhun]` (Ak Oba'dan bölüm sonu ekranına kadar yürür, konuşur, dövüşür; hata ya da takılmada durur).
- [x] 6. VR (16 Kas): Quest'te birinci şahıs yürüyüş (sol çubuk), dönüş (sağ çubuk, adım adım), ışınla seçme ile konuşma ve dövüş menüsü. IWER öykünücüsüyle denendi (`araclar/vr-dene.mjs`); gerçek Quest'te gözle bakılacak.
- [ ] 7. Cila: ışık/gökyüzü günün saatine göre, sesler (klasik oyunun ses motoru), yürüyüş/saldırı animasyonları, performans (telefonda 60 kare).
  - [x] 7a (16 Kas, 3): sesler, klasik ses motoru (`../src/ses.js`) klasikteki yerlerinde: harita ezgileri, menü/diyalog tıkı, duvara çarpma, karşılaşma, vuruş (etkili vuruşta güçlü), bayılma, seviye, şifa, hamle öğrenme, kement fırlatma ve sallanma, yakalama, kaçış, eğitici yenilince zafer ezgisi; AYARLAR'da klasik SES: AÇIK/KAPALI; ilk dokunuşta/tuşta/VR tetiğinde ses uyanır.
  - [ ] 7b: telefon performansı (başsız denemede tarayıcı Kayın Ormanı / Kızılkaya'da birkaç dakika sonra kapanıyor; eski sürümde de aynı: bellek ya da çizim yükü incelenecek).
  - [ ] 7c: ışık/gök günün saatine göre; yürüyüş/saldırı animasyonları.

Her çalışmanın sonunda `HD-GUNLUK.md`'ye tarihli kısa not yazılır, bu listede biten adım işaretlenir.
