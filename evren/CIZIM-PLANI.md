# Çizim Planı — Mr. Anduv! görsel kalite tabanını bütün oyunlara taşıma

Emre (15 Kasım 2026, Japonya'dan): "Bana hiç sormana gerek yok artık, önerdiğin şekilde ve belirlediğin kendi metodunla başla ve bitir; Japonya dönüşü bana neler yapmam gerektiğini listelersin."
Bu dosya o işin tek takip yeri. Kendiliğinden çalışan oturumlar (zamanlanmış görev "Çizim planı") her çalışmada işaretsiz İLK adımı alır, bitirir ya da anlamlı bir parçasını bitirip ne kaldığını yazar, işaretler, sonra günlüğe (en altta) bir satır ekler.

## Çalışma tutumu (Emre, 15 Kas 2026 — bütün süreçlerde)
"Önce oyunun ilk bölümünü tamamla, ben oynayıp test edeyim, notlarımı ileteyim; sen arka planda işlere devam et. Genel tutumumuz bu olsun ki emek ve iş gücümüzü en verimli kullanalım."
- Önce **oynanabilir bir dilim** bitir (bir bölüm baştan sona yeni çizimde), hemen önizlemeyi yayımla, Emre'ye kısa not at; Emre test ederken sıradaki işe geç.
- Her anlamlı parçadan sonra aynı önizleme adresine yeniden yayımla (Tamga Yolu 2D: https://claude.ai/artifact/7PvYixwuGEgcXcQb5EULu7).
- Emre'nin test notları gelince sıradaki işten önce onlar yapılır.

## Kalite tabanı (her adımda geçerli)
- Kayıt defteri (Design System artifact "Mr. Anduv! Görsel Kayıt Defteri") ve `/preferences.md` kuralı: kaba/yer tutucu çizim yok; ayrıntılı çizim karakter, ışık, gölge, hale, parçacık, katmanlı arka plan.
- Ortak kalem: kurt-yolu `src/cizim/kalem.js` (kontur `#1e130b`, `ton`, `hacim`, `kurk`, `goz`, `yerGolgesi`…). Ortak kadro: `src/cizim/kadro.js` (Temür, Bozbörü, Dede Korkut, oba halkı). Başka oyuna taşırken bu dosyaları kopyala, karakteri yeniden icat etme (evren kuralı: ortak karakter her oyunda aynı).
- Netlik: Phaser oyunlarında kurt-yolu `src/netlik.js` (tuval gerçek pikselde, oyun mantığı aynı); tuval oyunlarında Tulpar/Gökalp `www/gorsel.js` yöntemi (3x iç tampon, yazı kuyruğu).
- Ölçüler aynı kalır: yeni doku eski anahtar ve eski mantıksal ölçüyle üretilir (`hdDoku`), yerleşim/çarpışma değişmez.
- Her adımda: derle, Playwright ile 390×844 ve 844×390'da aç (google-chrome, `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`), sayfa hatası yok, ekran görüntüsünü gözle kontrol et. Kötü görünen çizimi düzelt, yayımlamadan önce.
- Ses (Web Audio kullanan her oyunda, dokunduğun oyuna da uygula): iPhone sessiz anahtarı açıkken Web Audio susar → `navigator.audioSession.type='playback'` (iOS 17+); AudioContext kilidi touchend/click/keydown'da da açılır, boş tampon çalınır, görünürlük dönüşünde `resume()`. Örnek: Demir Kağnı v0.3.1 `ensureAudio` (15 Kas, Emre: "Demir Kağnı'da ses gelmiyor").
- Saygı kuralları (EVREN.md): kutsal varlık/kişi tasvir edilmez; tema yazıyla söylenmez.
- Mağazada olan oyun (Malazgirt, CBM, KM, Kurt Yolu inceleme sırasında olabilir): iş AYRI DALDA yapılır; main'e birleştirme ve mağaza gönderimi Emre'nin cihazda gözle onayından sonra (yayın güvenliği). Mağazada olmayan oyunda iş bitince main'e birleştirilebilir; sürüm numarası artırılır, `araclar/yayin-kontrol.sh` geçmeli. Hiçbir mağazaya gönderim yok, sırlara dokunma.

## Adımlar

### B0. Tamga Yolu 2D — 1. BÖLÜM BAŞTAN SONA YENİ ÇİZİMDE (Emre 15 Kas: önce bu; o oynarken gerisi sürer)
Haritalar: Ak Oba, Bozkır Yolu, Orhun Obası, Kızılkaya Yolu, Yeşil Oba, Kayın Ormanı ve iç mekânlar.
- [x] B0a. Bölüm 1 karoları: . , " : # = T ~ r v ^ M Y ve iç: e k o s w y z m c x
- [x] B0b. Bölüm 1 yapıları: yurt, otağ, ev, otacı, pazar, tamga otağı
- [x] B0c. Bozkır Yolu yabanileri: doğancık, kangalcık, su iyesi, balarısı, eşek, kuzucuk, tekir, gelinböceği, kirpi, güvercin
- [x] B0d. Kayın Ormanı yabanileri: ipekçik, koza, iye, vankedisi, baykuşçuk, ateşböceği, sülün
- [x] B0e. Kızılkaya Yolu yabanileri: kaya iyesi, demircin, od iyesi, yarasa, bozayı, tosbağa, pars, karakoncolos, albastı, şahmeran, Ankara tavşanı, kuzgun; Kara Tümen eri (oncu) ve Karaçor
  - not: Bölüm 1 eğitmen takımlarındaki türlere B0f denemesinde bak (çizimi olmayan kalırsa orada çiz).
- [x] B0f. Bölüm 1'i baştan sona oyna-dene (Playwright), önizlemeyi yayımla, Emre'ye haber ver
  - not: 12 harita (dış + iç) ve 34 türün hepsi HD; eksik tek tür Buğra'ydı, çizildi. Savaşa bölgeye göre vektör manzara eklendi. Önizleme yayımı zamanlanmış çalışmada izin denetiminden geçmiyor: güncel derleme (dal `cizim-2d` 70bf6d0, `npx vite build` → `dist/index.html`) Emre'nin oturumunda aynı adrese yayımlanacak (Z2 listesinde).

### B. Tamga Yolu 2D (klasik; Emre 15 Kas: "2D'si de uyarlanabilir") — ÖNCELİKLİ (Emre 15 Kas: 2D'nin yeni çizimlerini görmek istiyor; A6–A8'den önce yapılır)
- [x] B1. Netlik: klasik motor 240×224 kendi tuvalinde (`src/grafik.js`, `src/motor.js`); tuvali gerçek pikselde çizecek ölçek katmanı (GW/GH mantığı aynı). Ortak kalemi `src/cizim/` altına kopyala.
- [x] B2. Ortak kadro (Temür, Bozbörü, Dede Korkut, oba halkı) dünya ve savaş ekranlarına
- [x] B3. Yaratıklar (114 tür, `src/cizimler*.js` → vektör): 114/114 HD (16 Kas). Dosyalar: `yoldas2d.js`, `yaban2d.js`, `dusman2d.js`, `orman2d.js`, `kizilkaya2d.js`, `bolum2_2d.js`, `bolum3_2d.js`, `sugok2d.js`, `otuken2d.js`, `son2d.js`; her birinin önizlemesi `src/_onizleme/<ad>.html`. Ortak gövdeler yeniden kullanıldı (at, kuş, baykuş, kurt, arslan, karsak, balık).
- [x] B4. Karolar, binalar, otağ/tamga otağı, menü/diyalog kutuları (16 Kas: `karo2d_ek.js`, `bina2d_ek.js`, `grafik.js` kutu/ok; önizleme `_onizleme/b4.html`)
  - not: savaş/menü ekranındaki can çubukları ve küçük simgeler hâlâ piksel; B5 denemesinde göze batan olursa orada cilalanır.
- [x] B5. Deneme, sürüm, main (Tamga Yolu mağazaya çıkmadıysa); HD planıyla çakışma yok (HD `hd-onizleme/` ayrı).

### A. Kurt Yolu (dal `cizim-hd`)
- [x] A1. Netlik + kalem + kadro: Temür, Bozbörü yavru/kurt, Dede Korkut, Altay Ata, oba halkı (15 Kas)
- [x] A2. Altınorda Otağı: otağlar, çit, tuğ, kazan, tulum, saman, seren, bozkır zemini (15 Kas)
- [x] A3. Orman (ormanSanat.js) ve Idil (idilSanat.js) bölgeleri (15 Kas)
- [x] A4. Ural, Kızılkum, Ergenekon, Altay bölgeleri (15 Kas)
- [x] A5. Düşmanlar ve yaratıklar (sprites.js: ONCU, ALKARISI, KARAKUS, IYE, TEPEGOZ, OKCU, KARIYESI, TULPAR, SAHMERAN, BAHADIR, YELBEGEN, GOLGE, MUHAFIZ, KARACOR, KAYIKCI, SUIYESI, AKTURNA, BATAKCIN, EVREN, ALBASTI, KUMEJDERI, AKINCI, BOZDOGAN, SARUCA, YARASA, DEMIRCIN, ODIYESI, KAYAIYESI, BEKCI) — küçük + `b_` savaş boyu (15 Kas)
- [x] A6. Yiğitler (YIGIT_KALIP), at/deve/Buğra, eşyalar (kemer, ağ, yumurta, koruk, tamga, kopuz, yay), Boot.js efekt dokuları (ok, yaprak, alev…)
- [x] A7. Savaş ekranı, menü arka planı (dağlar, ay), BolumSonu/Final sahneleri; ışık/hale/parçacık cilası
- [x] A8. Bütün bölgeleri baştan sona oyna-dene (Playwright), `yayin-kontrol.sh`, sürüm artır, `cizim-hd` → main birleştir (Kurt Yolu henüz mağazada değil; inceleme bekleyen 1.1.0 varsa ona dokunma, yeni sürüm sıradaki gönderim olur). Mağaza ekran görüntülerini yeniden üret (`npm run gorseller`).

### C. Topçular
- [x] C1. Netlik (tuval gorsel.js yöntemi), topçular ve toplar vektör (yeniçeri/topçu kıyafeti, yüzlü), arazi dokusu
- [ ] C2. Patlama, duman, gülle izi parçacıkları; kale/hedef çizimleri; mağaza görselleri
- [ ] C3. Deneme, yayın kontrolü, sürüm (mağazadaysa ayrı dal)

### D. Hisar: Kara Gece
- [ ] D1. Savaş birlikleri (Sekban, Okçu, Kalkancı, Akıncı, Humbaracı, Deli, Alp Er) ve düşmanlar (gulyabani…) vektör, yürüme/vuruş canlandırması
- [ ] D2. Hisar ve Kara Kule, savaş arka planı (gece, ay, ışık), birlik kartları resimleri
- [ ] D3. Menü ekranlarına cila (panel derinliği, kayıt defteri renkleri); deneme, sürüm (mağazadaysa ayrı dal)

### E. Kafa Topu (Legend Heads) — cila
- [ ] E1. Kafalara ışık/gölge, kontur tutarlılığı; stat derinliği, gece/gün ışığı, gol parçacıkları. Panolar ortak pano setinden. Deneme, sürüm.

### F. Kaptan Mecit + Champion Battle Manager (tek oyun kuralı: ikisine birden)
- [ ] F1. Ortak yüz çizicisi: oyuncu, teknik direktör, asistan, gazeteci; addan tohumlu (aynı ad = aynı yüz), saç/sakal/ten/yaş; KM3'teki beş saç modeliyle uyumlu. Kadro, transfer, maç sonu, basın ekranlarına. CBM'de FM2010 menajer çizgisi BOZULMAZ: yalnız portre yeri eklenir.
- [ ] F2. Ortak arma çizicisi (kulüp rengi + şehir/simge, kalkan biçimleri) ve kupa çizimleri (kupa kaldırma anı)
- [ ] F3. Reklam panolarına çizimli Mr. Anduv! oyun panoları (Temür ve Bozbörü, Tulpar, Gökalp, Demir Kağnı…): önce kaptan-mecit `km3/veri/takimlar.json` "panolar" kaynak listesine, sonra bütün repolara. KM Klasik'in piksel oyuncularına dokunma (nostaljik kimlik).
- [ ] F4. Her ikisi ayrı dalda; main'e birleştirme Emre'nin TestFlight/kapalı test onayından sonra.

### G. Malazgirt Akıncıları (mağazada, 3D) — ayrı dal `gorsel-1.7`
- [ ] G1. Akıncı, at, sancak modellerini Tamga HD insan kiti düzeyine (yüz, kaftan, börk, eklem); ışık yumuşatma, gök geçişi (kamera yere baktığından gökyüzü görünmüyor: ufku kadraja alacak hafif kamera eğimi düşün). Deneme kodu: önceki oturumda yapılan zemin/yol dokusu fark yaratmadı, model işi şart.
- [ ] G2. Önizleme (Artifact) + Emre'nin cihazda onayı için not. main'e birleştirme YOK.

### H. Kırmızı Yalı — piksel kimliği korunur
- [ ] H1. Pikseli koruyarak cila: tuval netliği (tamsayı büyütme), fener ışığı/hale, sis, yağmur, su yansıması. Tam vektör çizime geçme (karar: Claude, 15 Kas; Emre isterse sonra).

### Z. Kapanış
- [ ] Z1. Gelişim Defteri (G42 satırı) ve Kayıt Defteri tablosunu güncelle (hangi oyun ✔).
- [ ] Z2. Emre'ye "Japonya dönüşü yapılacaklar" listesi: her oyun için hangi dal/derleme, cihazda neye bakacağı, hangi mağazaya ne gönderileceği (gönderimi o yapar), yenilenecek mağaza ekran görüntüleri. Bu listeyi aşağıya "Emre'ye liste" başlığıyla yaz ve mesajla gönder.

## Deneme ipuçları
- Kurt Yolu'nda bir bölgeye doğrudan `scene.start('Idil')` ile atlamak oyunu kilitliyor (eski kodda da; kayıt durumu eksik). Çizimleri denemek için `src/_onizleme/*.html` sayfaları: `src` klasörünü `python3 -m http.server` ile sun, sayfa çizim modülünü doğrudan içe aktarıp tuvale çizer (örnek: `_onizleme/idil.html`). Otağ ve Orman, menüden Enter'larla girilip `getScenes(true)[0].scene.start('Orman')` ile açılabiliyor.

## Günlük
- 2026-11-15: A1, A2 bitti (kurt-yolu `cizim-hd`, commit'ler 15 Kas). Analiz: Hisar/Topçular büyük kazanç, Kafa Topu cila, Kırmızı Yalı piksel kalır, Malazgirt 3D model işi ister, KM/CBM yüz+arma+pano.
- 2026-11-15 (2): A3 bitti: `cizim/orman.js`, `cizim/idil.js` (kurt-yolu `cizim-hd`). Plan ve zamanlanmış görev "Çizim planı" kuruldu (Tokyo 00:14, 04:14, 08:14, 12:14, 16:14, 20:14).
- 2026-11-15 (3): A4 bitti: `cizim/ural.js`, `kum.js`, `ergenekon.js`, `altay.js` (kurt-yolu `cizim-hd` 5f94ad1). Kızılkum zemini sahne içinde tepe/vaha eklendiği için HD tuval açık tutulup `vaha()` sonunda yenileniyor. Ders: degrade `rgba(0,0,0,0)`'a sönerse gri hale yapıyor; bütün `leke`ler düzeltildi (GELISIM G42). Ergenekon karanlık örtüsü eskisi gibi. Sırada A5 (düşmanlar).
- 2026-11-15 (4): A5 bitti: `cizim/dusman.js` 29 düşman/yaratık (kurt-yolu `cizim-hd` 58d114d). Tepegöz Gökalp'ten, Yelbegen (yedi baş) ve Albastı Tulpar'dan, Erlik Gölgesi Gökalp'ten taşındı (`sigdir`: kutuya sığdır, kontur kalınlığı sabit). Kara Tümen askerleri ortak insan kalıbına miğfer/pul zırh/mızrak. Önizleme `_onizleme/dusman.html`; savaş ekranı 390×844 ve 844×390'da hatasız. Sırada A6 (yiğitler, binekler, eşyalar, efekt dokuları).
- 2026-11-15 (5): B1 ve B2 bitti (tamga-yolu dal `cizim-2d` f9c4848, 15c3424). Tuval gerçek pikselde (`src/netlik.js`, NET.S); `hdKaydet(anahtar, çizici)` ile eski kalıp/karo/bina anahtarına HD vektör asılıyor (`karo:<harf>`, `bina:<tür>` kancaları B4 için hazır). `src/cizim/kadro2d.js`: Temür, Aybike, 27 kişi × önden/arkadan/yandan × 3 adım, Dede Korkut, Bozbörü, Gökbörü, Akbörü. Ortak kadroya `p.arka`, `p.adim`, `insanYan` eklendi (kurt-yolu `cizim-hd` 0e46144). Önizleme `src/_onizleme/kadro2d.html`. 390×844 / 844×390 hatasız. Kalan: Kara Tümen öncüsü ve Karaçor kişi kalıpları piksel (B3'te düşmanlarla). Sırada B3 (yaratıklar).
- 2026-11-15 (6): Emre telefondan bakınca başlangıç seçiminde yalnız Bozbörü yeniydi; B3'ten öne alınıp Atmaca ve at soyu çizildi (dal `cizim-2d`). Oynanabilir önizleme: Artifact "Tamga Yolu 2D Önizleme" (https://claude.ai/artifact/7PvYixwuGEgcXcQb5EULu7), her adımda aynı adrese yeniden yayımlanır.
- 2026-11-15 (7): Emre: "önce ilk bölüm, ben test edeyim" → plan B0 eklendi, çalışma tutumu yazıldı. B0a (karolar, `src/cizim/karo2d.js`) ve B0b (yapılar, `src/cizim/bina2d.js`) bitti; önizleme yeniden yayımlandı. Ders: karo zemininde dikey degrade her sırada bant yapıyor, zemin düz boyanmalı; yumuşatmalı karo bir gerçek piksel taşırılarak çizilmeli (`__tasma`). Sırada B0c (Bozkır Yolu yabanileri).
- 2026-11-15 (8): B0c bitti (`src/cizim/yaban2d.js`: Kangalcık, Balarısı, Gelin Böceği, Eşek, Kuzucuk, Tekir, Kirpi). Kurt Yolu `dusman.js` Tamga'ya kopyalandı (kutular birebir aynı): 20 yaratık + kuş kalıbından 5 tür + Kara Tümen eri + Karaçor tek seferde HD (`src/cizim/dusman2d.js`; kaynağa `kusHD`/`KUS_P` dışa açıldı, kurt-yolu `cizim-hd`). Önizleme yayımlandı.
- 2026-11-15 (9): B0d bitti (`src/cizim/orman2d.js`, dal `cizim-2d` 12f2611): İpekçik (dut yaprağında, ipek ipliği), Koza (ipek sargısı, aralıktan bakan gözler), Van Kedisi (bir göz gök mavisi bir göz kehribar, kızıl halkalı kuyruk), Baykuşçuk (dalda, yüz diskleri), Ateş Böceği (yanan karın, ışık zerreleri). Savaş 390×844 / 844×390 hatasız; önizleme yeniden yayımlandı. Sırada B0e (bozayı, tosbağa, pars, karakoncolos, Ankara tavşanı).
- 2026-11-15 (10): B0e bitti (`src/cizim/kizilkaya2d.js`, dal `cizim-2d` 9d92b6f): Bozayı (arı kokusu), Tosbağa (pullarda eski haritanın altın yolu), Pars (gül benek, gece gözleri), Karakoncolos (kırağılı post, boynuz, köz göz; Kırmızı Yalı'yla aynı yüz), Ankara Tavşanı (yün). Aynı kalıbı paylaşan Caretta, İrbis, Gulyabani kendi paletleriyle. Savaş 390×844 / 844×390 hatasız. Önizlemeyi yeniden yayımlama bu çalışmada izin denetiminden geçmedi (zamanlanmış çalışmada Artifact yayımı engellendi): önizleme adresi hâlâ B0d sürümünü gösteriyor; B0f'de ya da Emre'nin oturumunda yeniden yayımlanacak. Sırada B0f.
- 2026-11-15 (11): B0f bitti (dal `cizim-2d` 70bf6d0). Bölüm 1'in 12 haritası 390×844 / 844×390'da açıldı, sayfa hatası yok; 1. bölümde geçen 34 türden yalnız Buğra HD değildi → `kizilkaya2d.js` `bugra` (iki hörgüçlü kervan devesi, kilim yükü, püsküllü yular, pirinç çan). Savaş ekranı düz krem zeminden bölgeye göre vektör manzaraya geçti (`src/cizim/savaszemin.js`: bozkır gök/karlı dağ/uzak yurtlar/kartal, Kayın Ormanı gövde+ışık huzmesi+düşen yaprak, Kızılkaya kızıl masa dağları, iç mekânda kerege/tündük ve kilim basamak; dik ekranda üstteki boş şerit artık manzara, GELISIM G45). İngilizcede rehber kartı gövdesi Türkçe kalıyordu, düzeltildi (`dil.js`). Önizleme yayımı yine izin denetiminden geçmedi. Sırada B3 (kalan yaratıklar).
- 2026-11-16: B3 parçası: 2. bölüm (Ergenekon, Vadi, Demirci Obası) yabanilerinin hepsi HD (dal `cizim-2d` cf847df, `src/cizim/bolum2_2d.js`, önizleme `_onizleme/bolum2_2d.html`): 10 tür + Kangal gövdesinden Malaklı/Akbaş, Kızıl Geyik gövdesinden Ak Geyik. Savaş 390×844 / 844×390 hatasız. Kalan 48 tür; sırada 3. bölüm yabanileri.
- 2026-11-16 (2): B3 parçası: 3. bölüm yabanileri HD (dal `cizim-2d` ffe064f, `src/cizim/bolum3_2d.js`, önizleme `_onizleme/bolum3_2d.html`): Kazcık, Kars Kazı (kar taneleri), Turnacık, Martı (gagasında simit), Flamingo (tek ayak, tuz gölü), Kelaynak (yanardöner tüy), İpek Kelebeği, Ankara Kedisi (bir göz mavi bir göz kehribar), Kunduz (bent dalı). Savaş 390×844 / 844×390 hatasız. 75/114; kalan 39, sırada balıklar ve gök iyeleri.
- 2026-11-16 (3): B3 parçası: su ve gök HD (dal `cizim-2d` 33d35fd, `src/cizim/sugok2d.js`, önizleme `_onizleme/sugok2d.html`): Balıkçık (pullarında saklı altın kıvılcım), Hamsi (arkada sürüsü), İnci Kefali (akıntıya karşı), Alabalık, Mersin (kemik kalkan sırası, bıyıklar), İdil Ejderi (yüzgeç kulaklı, boynuzlu, pençeli su ejderi, göl), Yunus (dalga üstünde sıçrayış), Şimşekçik, Yıldırım İyesi (göğsünde davul derisi halkaları), Bulutçuk. İngilizce ad `IDIL DRAGON` (piksel yazıda İ küçük i gibi görünüyordu). Savaş 390×844 / 844×390 hatasız. 85/114; kalan 29.
- 2026-11-16 (4): B3 bitti, 114/114 tür HD (dal `cizim-2d` 310f5cf, 4c10c82). `otuken2d.js`: Fidancık, Ulu Çınar (beş loplu çınar yaprağı, alacalı kabuk), Karsak + Su/Gök/Od Karsağı, Arslancık, Arslan, Ulu Arslan, Turan Kaplanı, Tazı (kırmızı püsküllü tasma), Ceylan, Kulan, Argali. `son2d.js`: Yağız/Kırat (ulu at: kilim eyer örtüsü), Tuğrul (tuğ), Hüdhüd, Boz Baykuş, Koçbaşı, Ankara Keçisi, Sarlık, Van Gölü Canavarı (Süphan silueti), Zümrüdüanka, Hüma, Taşkanat, Pulcuk, Kaya Kabuk, Alaz Kurt. Savaş 390×844 / 844×390 hatasız. Sırada B4 (menü/diyalog kutuları; karo ve binaların 1. bölüm dışı kalanları).
- 2026-11-16 (5): B4 bitti (dal `cizim-2d` d9f20c8). Kalan bütün karolar HD (`karo2d_ek.js`: köprü, mağara zemini/duvarı, merdiven deliği, ip merdiven, demir kapı, fidan, kuyu, çömlek, Korkut'un Yolu basamağı, yel kapısı) ve taş yapılar (`bina2d_ek.js`: Kaşgar kalesi, kümbet, Altay kurganı balbal + geyik taşıyla, şifahane, bedesten). Diyalog/menü kutusu ve seçim oku vektör (yuvarlak köşe, parşömen, altın iç çerçeve, köşe baklavası; ölçüler aynı). İngilizcede İ → I (piksel yazıda "iTiL HARBOR" görünüyordu). Ders: köprü gibi 2+ karo geniş yapılarda kenar süsü karoya konmaz, ortada çift çizgi olur. Kaşgar, Ergenekon, Yel Otağı, Balbal, İtil, Korkut'un Yolu, Gök Otağı 390×844 / 844×390 hatasız. Sırada B5 (deneme, sürüm, main).
- 2026-11-17: B5 bitti. `cizim-2d` main'e alındı (Tamga Yolu mağazada değil, SON-SURUM 0.0.0; HD işiyle dosya çakışması yok), sürüm 0.28.0, `yayin-kontrol.sh` geçti (main 8c67a23). Denemede uzun yaratık adı ("VAN GÖLÜ CANAVARI") savaş kutusundan taşıyordu → `yazSig` (sığmayan ad küçülür; savaş, takım, Bitig). iPhone sessiz anahtarı ses kuralı `src/ses.js`'e uygulandı. Mağaza yenilikler metni (TR/EN) eklendi. Önizleme bu kez yayımlandı (Artifact sürüm 6, 0.28.0). Sırada A6 (Kurt Yolu yiğitler, binekler, eşyalar, efekt dokuları).
- 2026-11-17 (2): A6 bitti (kurt-yolu `cizim-hd` 61a6207, `src/cizim/esya.js`, önizleme `_onizleme/esya.html`). Beş yiğit ortak insan kalıbıyla (Dumrul'a topuz + pul zırh, Turalı'ya kılıç, Kazan'a sorguç, Beyrek'e ak sakal); at ve Buğra Tamga Yolu 2D'den birebir (deve ve Kara Buğra aynı gövde, Kara Buğra'da kızgın göz + mor büyü); 8 eşya ve Boot.js'in 10 efekt dokusu HD (`efektleriUret`). Savaş (Dumrul, Kara Buğra, kaçış kutusu) 390×844 / 844×390 hatasız. Sırada A7 (savaş ekranı, menü arka planı, BolumSonu/Final).
- 2026-11-17 (3): A7 bitti (kurt-yolu `cizim-hd` 6b209b5, `src/cizim/sahne.js` + `src/arka.js`, önizleme `_onizleme/sahne.html`). Ortak manzara çizicisi: gök → Kuş Yolu/yıldız → hilal ya da güneş haleli → üç sıra karlı dağ (yüz gölgesi, kenar ışığı, pus) → bölge orta planı (oba ve tuğ, kayın ormanı, İdil suyu, Ural çamı, Kızılkum tepesi, Ergenekon erimiş demir damarı, Altay balbalı) → zemin (ot, taş, lale) → kenar karartması. Menü, 7 bölgenin savaş ekranı, 5 bölüm sonu gecesi (kamp ateşi + kıvılcım), final şafağı (ışınlar), Bozkır Sınavı. Canlı katman: titreyen yıldız, kayan yıldız, ateş böceği, kar, kıvılcım. Telefonda bellek için aynı anda tek arka plan dokusu. 390×844 / 844×390 hatasız. Sırada A8 (bütün bölgeler baştan sona, sürüm, main).
- 2026-11-17 (4): A8 bitti. Kurt Yolu 1.5.0: `cizim-hd` main'e alındı (main f2327df), `yayin-kontrol.sh 1.5.0` geçti. 7 bölge, bölüm sonu, final, Bozkır Sınavı ve 5 savaş 390×844 (dpr 1 ve 3) ve 844×390'da hatasız. Bulunan: Ergenekon telefon ölçeğinde simsiyahtı (netlik + renderTexture) → 2D tuval örtü (GELISIM G63); final jeneriği perdesi şafağı örtüyordu (0.88 → 0.66, yazı gölgesi); savaşta hilal can/öfke çubuğunun arkasındaydı. Mağaza metinleri (piksel → ayrıntılı çizim, TR/EN, 1.5.0 yenilikleri) ve 24 mağaza ekran görüntüsü yenilendi (`araclar/ekran-goruntuleri.mjs`). İkon/öne çıkan görsel (`npm run gorseller`) hâlâ piksel kalıptan; Emre'nin kararına bırakıldı (Z2). Sırada C1 (Topçular).
- 2026-11-17 (5): C1 bitti (topcular dal `cizim-hd` e1f1021, `www/gorsel.js`; Topçular mağazada → main'e birleştirme yok). Osmanlı topçusu (ak üsküf, al dolama, pala bıyık, fitil sopası ışıklı), kale savunucusu (çelik miğfer/göğüslük, saygılı yüz), Türk yayı, tüfek; tunç namlu (kuşak, lale nakışı) ve demir namlu, dönen tekerli kundak, havan; otağ (saçak, alem), dalgalı sancak; güneş halesi, gölgeli bulutlar, servili sırtlar, su pırıltısı; arazi bitmapine doku (katman, çakıl, kök, çim saçağı, gelincik; taşlarda ışık/gölge, yosun, çatlak; maske aynı). Netlik: DPR en çok 3 (piksel sınırıyla). 844×390 bölüm 1 ve 13 hatasız; dik ekran eskisi gibi (telefonda çevir perdesi). Sırada C2 (patlama, duman, gülle izi; mağaza görselleri).
