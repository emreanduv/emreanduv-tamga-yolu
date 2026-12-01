# Mr. Anduv! Gelişim Defteri

Evren kitabının (EVREN.md) kardeşi. Evren kitabı **ne anlattığımızı**, bu defter **nasıl yaptığımızı** tutar: her iyileştirme, ders ve ortak özellik bir satırdır; her ürün için durumu bellidir. Amaç: bir oyunda yapılan iyileştirme o oyunda kalıp unutulmasın, gerekli olan her ürüne derç edilsin (Emre'nin kuralı, 14 Kasım 2026).

## Nasıl kullanılır (her oturum)

1. **İşe başlarken:** Çalıştığın ürünün sütununa bak. `⏳` olanlar o üründe bekleyen işlerdir; yaptığın işle çakışmıyorsa sıraya al.
2. **Yeni bir iyileştirme yaptığında:** Aşağıdaki listeye bir satır ekle (kimlik, ne, nerede doğdu, neden). Matriste her ürün için durumunu yaz: başka ürüne uymuyorsa `—`, uyuyorsa `⏳`.
3. **Bir ürüne uyguladığında:** O hücreyi `✓` yap ve kısa notu (sürüm, dosya) "Notlar"a ekle.
4. **Bilmiyorsan** `?` bırak; tahminle `✓` yazma. Bir ürünü tararken `?`'leri gerçek duruma çevir.
5. Emre'nin geri bildirimi, test ekibinin önerisi ve yayında çıkan her ders buraya girer. Ürünün kendi CLAUDE.md'sindeki ayrıntılı tarif orada kalır; burada yalnız satır ve durum.

**Telefondan bakış:** Emre'nin takip sayfası https://claude.ai/artifact/BjFjVbyrGYPpULswECaQmx bu dosyadan üretilir (`evren/defter-sayfa/uret.py GELISIM.md cikti.html sablon.html`). Defteri değiştiren oturum sayfayı da aynı URL'ye yeniden yayımlar (Artifact `url` ile).

Pazarlama, panolar, mağaza sayfaları ve sosyal medya işleri ayrı defterde: `evren/PAZARLAMA.md` (Pazarlama Defteri).

İşaretler: `✓` uygulandı · `⏳` bekliyor (bu ürüne uyar) · `—` bu ürüne uymaz · `?` henüz taranmadı

## Ürünler

| Kısa | Ürün | Depo | Motor |
|---|---|---|---|
| KM | Kaptan Mecit (Klasik + Modern + VR) | kaptan-mecit (main) | Klasik: HTML tuval · Modern/VR: Godot 4.3 (`km3/`) |
| CBM | Champion Battle Manager | kaptan-mecit (champion-4 dalı) | HTML (Vite paketi); Modern maç görünümü KM3 web |
| MA | Malazgirt Akıncıları | malazgirt-akincilari | HTML |
| KY | Kurt Yolu | kurt-yolu | Phaser |
| TY | Tamga Yolu | emreanduv-tamga-yolu | HTML |
| TU | Tulpar | tulpar | ? |
| GÖ | Gökalp | emreanduv-gokalp | ? |
| LH | Legend Heads | legend-heads | DOM/tuval |
| TO | Topçular | topcular | ? |
| HK | Hisar: Kara Gece | hisar-kara-gece | ? |
| KR | Kırmızı Yalı | kirmizi-yali | ? |
| NS | Nutuk Salonu | nutuk-akisi | ? |
| YR | Yaşam Rehberi | yasam-rehberi | ? |
| YY | Yokuş Yolu | yokus-yolu | HTML tuval (Capacitor) |
| KV | Kervan Yolu | kervan-yolu | HTML + Three.js r128 (Capacitor) |

## İyileştirmeler

| Kimlik | Ne | Doğduğu yer · tarih | Neden |
|---|---|---|---|
| G01 | Adım adım rehber (ilk karşılaşmada ipucu kartı) | MA · Kas 2026 | Test ekibi (Testers Community) |
| G02 | Nasıl Oynanır ekranı + "Rehberi baştan göster" | MA · Kas 2026 | Test ekibi |
| G03 | Uygulama içi puan (başarıdan sonra, en çok 2 kez) | MA · Kas 2026 | Test ekibi |
| G04 | Paylaş / Arkadaşına öner | MA · Kas 2026 | Test ekibi |
| G05 | Bize yaz (sürüm ve platform bilgili e-posta) | MA · Kas 2026 | Test ekibi |
| G06 | Verilerimi sil (iki dokunuş) + gizlilik politikası | MA · Kas 2026 | Test ekibi, Meta DUC |
| G07 | ASO: kısa/uzun açıklamanın ilk satırları aranan kelimeler; her sürümde yenilikler | MA · Kas 2026 | Test ekibi |
| G08 | İlk ekranda dil sorusu (Türkçe öne seçili) | CBM · Kas 2026 | Emre |
| G09 | Sade, oyuncu dostu varsayılan ayarlar | CBM · Kas 2026 | Emre |
| G10 | Yayın öncesi kontrol betiği (dal main, standartlar, imza, sürüm) | MA · Kas 2026 | Geri giden sürüm olmasın |
| G11 | Türkçe "ı" yazı aralığı + iOS işaretlerinde U+FE0E + `turkce-yazi-kontrol.py` | NS (TestFlight) · Kas 2026 | iPhone'da "May s", mavi emoji kutuları |
| G12 | Reklam panolarında yalnız Mr. Anduv! ortak pano seti | KM · Kas 2026 | Marka tutarlılığı |
| G13 | Her mağazada aynı ad | Evren · 11 Kas 2026 | Emre |
| G14 | Her ekran telefon ölçüsünde denenir (iPhone 844×390 ve 390×844) | KM · 14 Kas 2026 | Menü telefonda sığmıyordu, Emre fark etti |
| G15 | Ekrandan uzun her pencere parmakla kayar; sürüklerken düğmeye basılmaz; ana eylem kaydırmadan görünür (yatayda iki sütun) | KM 1.7.2 · 14 Kas 2026 | Menü inmiyor, "Maça başla" görünmüyordu |
| G16 | Godot'nun gömülü yazısında olmayan işaretler (★ → ▶ ◀ ✓) için yedek yazı (DejaVu alt kümesi) | KM 1.7.0 · 14 Kas 2026 | Telefonda/web'de kutu çıkıyordu |
| G17 | Düzenleme modu + paylaşılabilir paket (PES option file usulü, `KMPAKET1`) | KM 1.7.0 · 14 Kas 2026 | Güncel kadro hayali, lisans riski olmadan |
| G18 | Kadroların haftalık otomatik güncellenmesi (CBM dünyası → KM) | KM · 14 Kas 2026 | Emre: hep güncel kadro |
| G19 | Karakter hareketinde duruş geçişi yumuşatma, virajda gövde eğimi | KM 1.6.9 · 13 Kas 2026 | "Hal ve hareketler" |
| G20 | Vuruş/çarpışma anında dokunuş titreşimi (VR'da kumanda) + kısa ağır çekim/sarsıntı | KM 1.6.9 · 13 Kas 2026 | Vuruşun ağırlığı |
| G21 | Klasik kumanda (Gameboy modu) — yalnız listedeki oyunlar | KY 1.3.5 · 11 Kas 2026 | Emre'nin onayladığı ölçü |
| G22 | Maç/oyun saati: gece / gün batımı / gündüz | KM 0.10.1 · 14 Kas 2026 | Görsel çeşit |
| G23 | Oyuncu yüzleri ve saç modelleri (addan sabit) | KM 1.7.1 · 14 Kas 2026 | FIFA hissi, yakın çekim |
| G24 | Ortak karakter her oyunda aynı görünüşte (ör. Yelbegen yedi başlı) | TU · 14 Kas 2026 | Evren kitabı kuralı |
| G25 | İngilizce içerik: kamu malı resmî çeviri varsa o (ör. Nutuk 1929), yoksa bizim çeviri; özgün söz Türkçe kalır | NS 1.2 · 12 Kas 2026 | Dil seçimi tam olsun |
| G26 | App Store Connect araçları Apple'ın yeni uç noktalarında (IAP v2 sürüm tabanlı; ad değiştirme aracı) | KM · 14 Kas 2026 | Apple: eski uç noktalar 2027 başında kalkıyor |
| G27 | Transfer talebi (mutsuz / az oynayan oyuncu gitmek ister; ikna et ya da kabul et) | CBM 4.9.0 · 14 Kas 2026 | FM derinliği (Emre: FM2027 hayali) |
| G28 | Bireysel talimatlar + oyuncu rolleri (bindiren bek, sahte 9…; yapay zekâ özelliklere göre seçer) | CBM 4.9.0–4.9.5 · 14 Kas 2026 | FM derinliği |
| G29 | Takım oyun anlayışı (Savunma / Dengeli / Hücum) | KM3 · 14 Kas 2026 | CBM zihniyetinin KM karşılığı |
| G30 | Tesisler (antrenman, altyapı; yönetimden yatırım) + altyapı alım günü raporu | CBM 4.9.1 · 14 Kas 2026 | FM derinliği |
| G31 | Transfer söylentileri + basın açıklaması (oyuncu/taraftar tepkisi) | CBM 4.9.2 · 14 Kas 2026 | FM derinliği |
| G32 | Sezon ödülleri (yılın oyuncusu, genç, menajer, sezonun 11'i) + menajer karnesi | CBM 4.9.3 · 14 Kas 2026 | FM derinliği |
| G33 | İstatistik ekranı (krallıklar, kartlar, iç saha/deplasman, seriler, sıralanabilir kulüp tablosu) | CBM 4.9.4 · 14 Kas 2026 | FM derinliği |
| G34 | Maç analizi: motora göre ayarlı xG, şut haritası, analist yorumu, sezon xG tablosu | CBM 4.9.6 · 14 Kas 2026 | FM derinliği |
| G35 | Scout bilgi yüzdesi, öneri ("İmza at / İzle / Unut") + veri analisti araması | CBM 4.9.7 · 14 Kas 2026 | FM derinliği |
| G36 | Soyunma odası: hiyerarşi, sosyal gruplar, takım uyumu, takım toplantısı | CBM 4.9.8 · 14 Kas 2026 | FM derinliği |
| G37 | Sözleşme maddeleri (imza parası, serbest kalma, maç primi, sonraki satıştan pay) + maaş/gelir denetimi | CBM 4.9.9 · 14 Kas 2026 | FM derinliği |
| G38 | İzleme modunda vuran oyuncu topun gittiği yöne döner (topukla gol görüntüsü) | CBM/KM3 `dis_mac.gd` · 14 Kas 2026 | Emre: "topukla vurup gol attı" |
| G39 | Ders: derleme komut zincirinde `set -o pipefail` (derleme hatası eski dosyanın gönderilmesine yol açmasın) | CBM 4.9.6 · 14 Kas 2026 | Kesme işareti derlemeyi bozdu, eski sayfa itildi; yayın öncesi kontrol durdurdu |
| G40 | Oynanabilir 2. ligler: küçük kulüple başla, çık; küme düşünce yönetim güveniyorsa devam | CBM 4.10.0 · 14 Kas 2026 | FM derinliği ("aşağıdan yukarı" kariyer) |
| G41 | Modern görünüm (3D): 2D oyunun birebir 3D hâli (senaryo, harita, diyalog, kurallar klasikten); yaratık kiti (parçalardan, klasik paletten) ve eklemli, yüzlü insan kiti (dirsek/diz, göz kırpma, kaftan, börk) | TY HD · 14 Kas 2026 | Emre: "tahta kol tahta bacaktan daha iyi bir yere"; Kurt Yolu gibi ilerlemeli oyunlara da |
| G42 | Görsel kalite tabanı: vektör çizim kalemi + ortak kadro (Temür, Bozbörü, Dede Korkut, oba halkı) + netlik (tuval gerçek pikselde, oyun mantığı aynı) | KY · 15 Kas 2026 | Emre: "dandika çizimler" yok; Tamga Yolu kalitesi her oyunda. Plan: `evren/CIZIM-PLANI.md` |
| G43 | Klavye: WASD + oklar aynı işi yapar (`e.code`), Boşluk ana eylem, Esc/P mola, Q/E ikinci eylem; tıkla-gez oyunlarında WASD ile yürü + E ile dokun | KR 1.3.1, HK 1.3.3, MA 2.0.1, TO 1.4.1 · 14 Kas 2026 | Emre: FIFA nesli WASD'ye alışkın |
| G44 | Yeni görünüm içeriği çatallamaz: klasik hikâye dosyaları (diyalog, tetik, eğitici, bayrak, kayıt) yeni görünümde **olduğu gibi çalıştırılır**; yalnız ekran çağrıları (soyle, sor, karart, savas) derlemede köprü dosyalarına yönlendirilir | TY HD · 15 Kas 2026 | Emre'nin "HD, 2D'nin birebir 3D hâli" onayı; bir metin düzeltmesi iki görünüme birden girer |
| G45 | Uzayan dik ekranda boş şerit kalmaz: eski 224 yüksekliğe göre dizili ekranlar (savaş, menü) üst şeridi düz renkle değil sahnenin kendi manzarasıyla doldurur; savaş arka planı bölgeye göre katmanlı vektör manzara (gök, uzak dağ, orman huzmesi, yurt içi kerege/tündük) | TY 2D · 15 Kas 2026 | Telefonda dik tutunca savaşın üstünde yarım ekran boş krem şerit kalıyordu |
| G46 | Çizim ara değeri: sabit adımlı oyun mantığı ile ekran çizimi arasında konum harmanlama (düzensiz kare süresinde titreme yok) | KM 0.10.5 web · 16 Kas 2026 | Emre: CBM, KM'den daha akıcı görünüyor |
| G47 | Milli takım menajerliği: federasyon teklifleri (itibara göre), kadroyu ülkenin bütün oyuncularından seçme, gerçek FIFA aralarında eleme grubu/hazırlık maçı, gerçek tarihlerde turnuva (grup + uzatmalı/penaltılı eleme turları), federasyon güveni | CBM 4.11.0 · 16 Kas 2026 | Emre: "milli takımları da seçip oynayabiliyor muyuz?" FM derinliği |
| G48 | Yürüyerek uçtan uca deneme: bir bot oyunun kendi yürüyüş/kapı/tetik mantığıyla haritadan haritaya yürür, konuşur, menü ve dövüşleri geçer, bölüm sonuna varır; her durakta ekran görüntüsü ve konuşma dökümü, sayfa hatası ya da takılmada durur | TY HD · 16 Kas 2026 | Tek tek kısayollarla denemek, haritalar arası akıştaki takılmaları (kapanmayan kilit, yanlış varsayılan seçim, örtülen oyuncu) kaçırıyordu |
| G49 | VR rahat hareket ve ışınla seçme: sol çubuk bakış yönüne yürür (yavaş), sağ çubuk 30° adım adım döner (baş çevresinde), menü levhası açıldığı yerde durur (başla dönmez), kumanda ışını düğmeyi işaretler, tetik seçer; başsız tarayıcıda IWER (Quest 3 öykünücüsü) ile otomatik VR denemesi | TY HD · 16 Kas 2026 | Kafayla dönen levha ve sürekli dönüş mide bulandırır; VR'ı gözlüksüz de denemek |
| G50 | Yalnız milli takım kariyeri: kulüpsüz başla, bir ülkenin teknik direktörü ol; sezon sonunda kulüpsüz devam ya da kulüp teklifi | CBM 4.12.0 · 16 Kas 2026 | Emre: "yekpare milli takım seçimi" |
| G51 | Kalıcı arşiv: geçmiş sezonların tam tabloları, krallıklar, sezon sezon transfer arşivi (en pahalılar, kulüp harcamaları), sezon karşılaştırma | CBM 4.12.0 · 16 Kas 2026 | Emre: "ne nerede, kim nereye gitmiş, kümüle bilgi yok" |
| G52 | Canlı transfer dönemi: transferler pencere boyunca gün gün (yaz 1 Tem–1 Eyl, kış 2 Oca–1 Şub), büyük işler ortada ve son günde; bomba transfer, haftalık özet, son gün | CBM 4.12.1 · 16 Kas 2026 | Emre: "transfer sezonları çok sönük" |
| G53 | Telefonda tablo yatay kaymaz: uzun ad kısalır (…), dar sütunlar; kaydırınca soldaki adın kesilmesi yok | CBM 4.12.1 · 16 Kas 2026 | Emre'nin uçak testi: puan durumunda kulüp adları kesik |
| G54 | Camia: adı ve tarzı olan başkan, 5 kişilik yönetim kurulu (destek/çekimser/karşı), başkanla aylık görüşme ve söz takibi, kulüp vizyonu karnesi, üç tribün ve pankart/protesto, 3 yılda bir kongre | CBM 4.13.0 · KM 1.7.4 (lig modunda başkan, taraftar nabzı, başkanın sözü, manşet; aynı başkan) · 16 Kas 2026 | Emre: "başkan, yönetim, futbol şubesi, taraftar… camiaların unsurları oyuna damga vurmalı" |
| G55 | Gelen teklifler: söylentiden resmî teklife; Kabul / Pazarlık / Ret, dönem dışında "dönem açılınca" anlaşma; cevapsız teklifi SD reddeder | CBM 4.13.0 · 16 Kas 2026 | Emre: "söylentiler var ama ortada ne transfer var ne bir şey" |
| G56 | Sportif direktör sezon içinde sözleşme uzatır (Ekim–Mayıs); oyuncu reddedebilir, bırakılacaklar önceden bildirilir | CBM 4.13.0 · 16 Kas 2026 | Emre: "SD ne sözleşme yeniliyor ne transfer yapıyor" |
| G57 | Ülkeye göre derbi: Türkiye'de yalnız dört büyük arası; başka yerlerde aynı şehir; İspanya/Almanya vb. ayrıca büyük maç | CBM 4.13.0 · 16 Kas 2026 | Emre: "küçük kulüple maçı derbi sayıyor" |
| G58 | Yönetim kurulu toplantısı ve kulübün işleri: stadyum büyütme, taraftar mağazası, banka kredisi (taksitli), tesis yatırımı oylamayla; "Kim ne yapar" görev tablosu | CBM 4.13.0 · 16 Kas 2026 | Emre: "kim alınacak, kredi mi çekilecek, mağaza mı açılacak, stadyum mu büyütülecek… görev dağılımı" |
| G59 | Futbolun düzeni: federasyon genel kurulu (gündem, kulübün oyu, kurallar değişir), hakem atamaları ve VAR tartışması, disiplin cezaları ve tahkime itiraz, medya baskısı, manşetler, köşe yazarları | CBM 4.14.0 · 16 Kas 2026 | Emre: "yasama, yürütme, yargı, medya da gerçekteki gibi oyuna tesir etmeli" |
| G60 | Taktik kamera (yüksek, geniş; izlemede varsayılan) | KM3 + CBM 4.14.0 · 16 Kas 2026 | Emre'nin uçak testi: izleme kamerası çok yakın |
| G61 | Telefonda tekrar şeridi kontrol düğmelerini kapatmaz; kaydırılan içerik iPhone saatinin altına girmez | CBM 4.14.0 · 16 Kas 2026 | Emre'nin uçak testi |
| G62 | Yeni kariyer yaz kampında başlar (1 Temmuz): transfer dönemi açık, başkanla tanışma, ilk gün camia mektupları; genel bakışta Camia kartı | CBM 4.15.0 · 17 Kas 2026 | Emre: "pek bir değişiklik yok, gene 8 Ağustos'tan başladık" |
| G63 | Gerçek veriyle kalibrasyon: ülke ülke gerçek transfer dönemleri, gerçek yayın geliri dağılımı, PFDK ölçüsünde cezalar, gerçek stadyum maliyeti; kaynaklar kodda yazılı, tahmin olanlar "tahmin" diye işaretli | CBM 4.15.1 · 17 Kas 2026 | Emre: "gerçekçilik ve gerçek veriler çok önemli, her zaman her yerde" |
| G64 | Gerçek ölçekte ekonomi: piyasa değerleri, ligin gerçek maaş eğrisi (Capology 2026-27, UEFA), sponsorluk ve ticari gelir, bonservis tavanı, UEFA %70 kadro maliyeti kuralı; yalnız yeni dünyalar, eski kayıtlar eski ölçekte | CBM 4.16.0 · 17 Kas 2026 | Emre: gerçek veri her yerde |
| G65 | 🔎 Her ekrandan arama (yazdıkça oyuncu/kulüp/lig/ülke, Türkçe harf duyarsız, kelime başından) ve ayrıntılı oyuncu araması; 🌍 milli takım sayfaları (çağrılan kadrolar ve tarihleri, olası kadro, milli maç/gol/çağrı) | CBM 4.17.0 · 17 Kas 2026 | Emre: "oyuncuyu nereden arayacağım, milli takım kadrolarını nereden göreceğim" |
| G66 | 🔭 Scout merkezi: bütün raporlar kalıcı arşivde, sezon sezon ve toplam; ülke/lig/mevki/genç/sözleşmesi biten scout görevleri; imza önerilen ve gelecek vaat eden gençler SD listesine kendiliğinden girer | CBM 4.18.0 · 17 Kas 2026 | Emre: FM2010'daki kümüle scout kayıtları; raporu açıp tek tek SD'ye önermek zorunda kalmasın |
| G67 | 💳 Taksitli bonservis (peşin, 2–4 taksit, taksit başına %2,5 vade farkı; yapay zekâ kulüpleri de bütçeyi aşmadan taksitle alır; finans ekranında borç/alacak) | CBM 4.18.0 · 17 Kas 2026 | Emre: günümüz futbolunda bütçeyi aşmamak için taksit |
| G68 | ❗ Verilmesi gereken kararlarda oyun durur (gelen resmî teklif, federasyon oylaması); gelen kutusunda mesaj altında önceki/sonraki ve Devam | CBM 4.18.0 · 17 Kas 2026 | Emre: teklif hiç önüne gelmeden SD reddetti; sürekli yukarı kaydırıp Devam'a basma döngüsü |
| G69 | 🎁 Sürpriz transfer: başkan (dünya yıldızı) ve SD (geleceğin yıldızı, fırsat) dönemde bir kez inisiyatif alır; başkanın tarzına göre | CBM 4.18.0 · 17 Kas 2026 | Emre: yönetim ve SD teknik direktöre hoş sürprizler yapabilsin |
| G70 | ⚖️ Federasyon kuralı aşılınca (yabancı kontenjanı, AB dışı, yerli yetişmiş) SD kadroyu kurala uydurur: listeye giremeyen fazlalığı satar, alıcı yoksa kiralar; bütün kulüplerde | CBM 4.18.3 · 17 Kas 2026 | Emre: sürpriz transferlerle 14'lük sınır 16 olursa SD 2 oyuncuyu göndersin |
| G71 | 📋 Kadro bildirimi: SD federasyona ve UEFA'ya kadroyu en güçlü şekilde bildirir (UEFA 2025/26 Md. 31: A listesi 25, 8 yerel yetişmiş/en çok 4 federasyon; B listesi U21; kışın 3 ek). Kim kalır ölçüsü: güç + gelişme payı + form + ilk 11. Kontenjan aşılınca fazlayı gönderir, boşalınca ihtiyaç mevkisinde doldurur | CBM 4.19.0 · 17 Kas 2026 | Emre: SD her kurala (federasyon, UEFA) adjustment yapsın |
| G72 | 📊 Kulüp bir ekosistem: aylık kulüp raporu (yönetim, finans, SD, scout, altyapı, sağlık, UEFA; senden beklenenler), sağlık → SD bağı (uzun sakatlıkta mevki ihtiyaç listesine), iyi oyuncu ikna edilip tutulur, kontenjanda liste değeri en düşük olan gider (KM3 lig modunda "Kulüp raporu" görünümü, 17 Kas 2026) | CBM 4.20.0 · 17 Kas 2026 | Emre: kulüp makinenin dişlileri gibi kurumsal ve profesyonel işlesin |
| G73 | 👥 Teknik ekip kadrosu: asgari ekibi (scoutlar, kondisyoner, fizyo, antrenör) kulüp kurar, SD scoutları pazarlara dağıtır (kendi lig, 2. lig gençleri, büyük ligler, G. Amerika); teknik direktör pazar değiştirir, ek eleman ister (yönetim onayı, bütçe); her scout haftalık rapor | CBM 4.21.0 · 17 Kas 2026 | Emre: asgari şartları kulüp sağlasın, ince işçilik teknik direktörde |
| G74 | 📚 Tahmin yerine gerçek veri: yerel yetişmiş (UEFA) ve yerli yetişmiş (İng./İt.) gerçek kariyer geçmişinden; FIFA RSTP 2027 (1 Oca 2027) %5 oyuncu payı (<150 bin €/yıl, ülkeler arası); scout ağı gerçek ölçeğe yakın (Liverpool ~12–15, The Athletic 2020). Kalan tahminler kodda işaretli (taksit vade farkı, orta kulüp ekip sayıları) | CBM 4.22.0 · 17 Kas 2026 | Emre: gerçeklerden ve gerçek verilerden asla uzaklaşmıyoruz |
| G70 | 💰 Doğrudan paralı ürün yok: her oyun/uygulama ücretsiz indirilir, ilk bölüm(ler) sonuna kadar oynanır; devamı uygulama içi tek seferlik **Tam Sürüm 1,99 $** (Apple IAP / Google Play Billing, "Satın alımı geri yükle" düğmesi şart). Yaşam Rehberi ve Nutuk Salonu hariç her ürün 1,99 $; ücretsiz indirme + oyun içinde Tam Sürüm. İstisna: kamu yararı uygulamaları (YR, NS ve bu türden yenileri) tamamen ücretsiz, kilitsiz; amaç markanın görünür olması | KY 1.5.0 · 17 Kas 2026 | Emre: Kurt Yolu 1,99 $ ile doğrudan paralı çıkınca "insanlar indirip denesin, beğenen alsın; bir daha doğrudan paralı çıkarmayalım" — evrenin ve bütün ürünlerin kuralı |
| G71 | Netlik koruması: savaş tuvali gerçek pikselde (üst sınır 2,5), kare çizim süresi ölçülür; 90 kare ortalaması 14 ms'yi geçerse netlik yarım basamak iner (en az 1). Çok askerli sahnede ayrıntılı çizim yavaş telefonu kasmasın | HK D1 · 17 Kas 2026 | Ayrıntılı vektör asker çizimi eski çizimden ≈4 kat pahalı; 70 askerli savaşta yazılım çiziminde 15–40 ms (`www/index.html` netlik/netDenetle) |
| G62 | 3D sahnede bellek ve takılma: sahneden çıkan her nesnenin (harita, dövüş modeli, efekt) geometri/malzemesi GPU'dan bırakılır, ortak malzemeler `kalici` işaretli; nokta ışık sayısı sabit (havuz: ışık sayısı değişince bütün gölgelendiriciler yeniden derlenir); telefonda çözünürlük 1,5 sınırı, 1024 gölge, seyrek ot, kare hızı 40'ın altına inerse çözünürlük kendiliğinden düşer; bellek denemesi | TY HD · 16 Kas 2026 | Uzun denemede tarayıcı kapanıyordu: 90 harita turunda GPU'da 10.700 geometri birikiyordu, şimdi sabit 228 |
| G63 | Netlik denemesi gerçek telefon ölçeğinde: Playwright'ta `deviceScaleFactor: 3` (390×844); 1 ile açınca netlik ölçeği 1'e düşer ve hata gizlenir. Netlik (tuvali S kat büyüten GL sarmalı) varken Phaser `renderTexture`/`DynamicTexture` kullanılmaz: çerçeve tamponu bütün sahneyi karartıyor; yerine yarım çözünürlüklü 2D tuval dokusu (`destination-out` ile ışık deliği) | KY 1.5.0 · 17 Kas 2026 | Ergenekon telefonda ve yan ekranda simsiyahtı; dpr 1 denemesi görmemişti (`src/scenes/Ergenekon.js` karanlik) |
| G75 | Ekran uyanık kalsın: oyun/uygulama açıkken dokunulmasa da kararmasın (iOS `isIdleTimerDisabled`, Android `FLAG_KEEP_SCREEN_ON`, masaüstü `powerSaveBlocker`, web Wake Lock; Godot'ta varsayılan açık) | CBM 4.22 · 17 Kas 2026 | Emre: CBM'de maç izlerken ekran kapanıyordu |
| G76 | 💶 UEFA finansal sürdürülebilirlik: kadro maliyeti %70 (maaş + bonservis amortismanı / gelir + satış kârı), futbol kazancı (3 yıl, 60 m€ + sağlam kulübe 10 m€/yıl), CFCB ceza ızgarası (Ek L.4), koşullu ceza, uzlaşma, A listesi kayıt kısıtlaması; SD alımda sınırı gözetir | CBM 4.23.0 · 17 Kas 2026 | Emre: FFP ve UEFA cezaları gerçek kurallarla olmalı |
| G77 | 🔊 Arka plandan dönünce ses motoru baştan kurulur (iOS "running ama sessiz"); maç hızı (x1/x2/x4) bir sonraki maça taşınır | CBM 4.22.5 · 17 Kas 2026 | Emre: uygulamaya dönünce tribün sesi gitti; her maçta x4 seçmek zorunda kalıyordu |
| G78 | 🏷️ Her isim önce gerçek veriden isim bozmayla (başkan, SD, TD, yardımcı, antrenör, kondisyoner, fizyo, scout); veri yoksa kurmaca; unvanlar (Dr.) ayıklanır; stadyum adları türetilmez | CBM 4.23.1 · 17 Kas 2026 | Emre: Aziz Yıldırım → Azoz Yuldurum gibi |
| G79 | 🧑 Ortak yüz çizicisi: addan tohumlu vektör portre (oyuncu, TD, asistan, yönetim, gazeteci, hakem); tohum Godot `String.hash()` ile birebir djb2 (JS `MAYuz.hash`), ten/saç/beş saç modeli KM3'teki seçimle aynı; aynı ad = her ekranda ve 3B maçta aynı görünüş | CBM `cizim-yuz` dalı (`www/yuz.js`) · 18 Kas 2026 | Çizim planı F1: menajer ekranlarında yüz yoktu |
| G80 | 1923 bölüm görev üreteci: sahne × görev türü (mesafe, akçe, takla, uçuş, bidonsuz) × süreye göre üç yıldız; her sahnenin son bölümü 1923 m menzili | YY 1.0.0 · 19 Kas 2026 | Emre: her oyun 1923 bölüm; uzun yol tek dosyada tutarlı üretilir |
| G81 | Yol kenarında evrenin yerli simgeleri: Malaklı araç geçince eşlik eder (bir kez bonus), Van kedisi bitişte, gölde Van Gölü Canavarı gölgesi | YY 1.0.0 · 19 Kas 2026 | Evren kitabı seçim mantığı: bugünün simgeleri ve yaşayan efsaneler |
| G82 | Piksel oyunlarda cila: keskin büyütme (tamsayı katına en yakın komşu, sonra cihaz ölçüsüne yumuşak küçültme) + 320×200'de titreşimli ışık halesi, sis, yağmur, satır satır su yansıması; yan çevrilmiş kısa ekranda sahne solda, metin sağda | KR 1.4.0 · 20 Kas 2026 | Çizim planı H1: piksel kimliği korunacaktı; yan ekranda sahne ekrandan taşıyordu |
| G83 | VR rahatlığı: adım adım dönüşte, harita geçişinde ve dövüşe giriş/çıkışta göz bir kare kararıp ~0,2 sn'de açılır; sol çubukla yürürken hızla orantılı kenar gölgesi (tünel görüş); kumanda ışını yeni düğmeye geçince kısa titreşim, ışın dururken çubukla gezmek bozulmaz | TY HD · 21 Kas 2026 | Görüşün birden sıçraması ve kenarda akan yer mide bulandırır |
| G84 | Kayıt cihazlar arasında eşitlenir: iPhone/iPad/Mac'te iCloud anahtar-değer deposu (yerel "Esitle" eklentisi, `www/esitle.js`, en son yazan kazanır, başka cihazın ilerlemesi açılışta/uygulamaya dönüşte yüklenir; "Verilerimi sil" iCloud'dan da siler); Android'de telefonun Google yedeği (`allowBackup`); Steam'de Steam Cloud. Sunucu ve üyelik yok | MA 2.0.4 · 21 Kas 2026; ortak sürüm (bütün kayıtlar, kancasız yazış özetle yakalanır, ilk çakışmada uzun kayıt kalır) ve kurulum aracı `malazgirt-akincilari/araclar/esitle_kur.py` ile bütün ürünlere (Fırsat, Gezi, Saat dahil); CBM kariyeri 1 MB'ı aşabileceği için iCloud Belgeler bekliyor | Emre: telefonu değiştirince oyunlar çöp olmasın, iki iPhone + Mac + iPad'de kaldığım yerden |
| G85 | Menüler oyun kutusuna sığar: açık her katman (ana ekran, Ayarlar, mola, Tam Sürüm) taşarsa `zoom` ile orantılı küçülür (en az 0,7), hiçbir düğme kesilmez; uzun listeler (Nasıl Oynanır) kendi içinde kayar; ana menü düğmeleri eşit genişlikte; üst sıradaki küçük düğmeler tek satır. Klasik kumanda açıkken oyun kutusu küçüldüğü için gerçek telefon ölçüsünde (çentik dahil) test edilir. | Tulpar / Gök Yolu 1.1.0 · 21 Kas 2026 (`sigdir()` www/index.html) | Emre'nin TestFlight ekranında ana menünün alt düğmeleri kesik, üst düğmeler iki satıra bölünmüştü: "menülere daha çok özen". |
| G86 | Klasik kumanda dik ekranda saatin/çentiğin altından başlar: iPhone açılışta güvenli alanı 0 bildirince saklanan gerçek değer (`mranduv-guvenli-ust`) ya da tahmin (Dynamic Island 60 px) kullanılır, yerleşim 3 sn'ye kadar yeniden ölçülür. Legend Heads'te dik ekranda kamera topla birlikte iki oyuncuyu da kadrajda tutar (en az 640 birim genişlik) | LH 1.4.6 (Emre'nin TestFlight ekran görüntüsü, 21 Kas) |
| G82 | Açılış serbest modda: ilk sekme/varsayılan mod serbest (dostluk maçı, serbest sürüş), kariyer/bölümler ikinci sekme; ana düğme ilk açılışta serbest modu başlatır | YY 1.0.1 · 21 Kas 2026 | Emre: "FIFA'nın ilk açılışta friendly mode'da açması gibi"; insanlar önce tadını alsın, puan toplasın |
| G87 | Piksel yazıda büyük İ: Press Start 2P gibi yazı dosyaları `İ`'yi küçük i gibi çizer (DİL → "DiL", GERİ → "GERi"). Yazı çizen tek işlevde `İ` yerine `I` yazılır, noktası üstüne bir piksel kare konur | TY 1.0.0 · 22 Kas 2026 (`src/grafik.js` yaz) | App Store görselleri hazırlanırken ilk ekrandaki DİL yazısında görüldü |
| G88 | iPad dikte çerçeve sığar: en uzun görüş yüksekliği bile ekranı taşırıyorsa oyun çerçevesi kumandanın üstündeki yüksekliğe göre daraltılır (`max-width`), kumanda ve menü kesilmez. Tablet ölçüsünde (1024×1366) mutlaka denenir | TY 1.0.0 · 22 Kas 2026 (`src/main.js` cerceveSigdir) | iPad ekran görüntüsünde savaş menüsü ve kumanda ekranın altında kalıyordu |
| G89 | App Store "Dil" alanında Türkçe: iOS Info.plist'e `CFBundleLocalizations` (tr, en), Xcode projesinin `knownRegions` listesine `tr`. Mağaza metni Türkçe olsa da derleme yalnız İngilizce bildirirse sayfada "Dil: İngilizce" yazar | TU 1.1.1 · 22 Kas 2026 (`ios/App/App/Info.plist`) | Karagöz ile Hacivat sayfasında dil yalnız İngilizce görünüyordu |
| G90 | 🔊 Ses koruyucu v3: arka plandan (başka uygulama, bildirim, kilit, arama) dönünce ses kendiliğinden gelir. `ses-kurtarici.js` v3 (bütün AudioContext'ler, birkaç kez resume + dürtme, `window.sesKurtar()`); iOS `AppDelegate` sonundaki `SesKoruyucu` sınıfı bildirimle (didBecomeActive/willEnterForeground/kesinti bitişi) `AVAudioSession` `.playback`+`.mixWithOthers` `setActive(true)` yapıp web görünümünü uyandırır; Android `onResume` `webView.onResume()`+`window.sesKurtar()`. Yayın kontrolünde aranır | KV 1.0.0 · 22 Kas 2026 (`www/ses-kurtarici.js`, kaynak emreanduv/kervan-yolu) | Emre: "her oyunumuzda var yeter artık… kalıcı bir çözüm". v2 yalnız JS idi; SceneDelegate kullanan uygulamada `applicationDidBecomeActive` hiç çağrılmadığından yerel taraf uyanmıyordu |
| G91 | Uyarı ne yapılacağını söyler: oyuncuyu uyaran her mesaj sorunu ve çözümü birlikte verir ("Viraj çok hızlı, yük kayıyor! 40 km/sa altına yavaşla", "Önde kar ve buz! 150 m ileride mavi halkada dur, ZİNCİR TAK"); gidilecek yer haritada ve dünyada belirgin işaretlenir (halka, tabela, mini harita noktası) | KV 1.0.0 · 22 Kas 2026 (`www/index.html` driveLogic, chainLogic, bladeLogic) | Emre: "ne yapmam gerektiğini de söylesin", "zincir takma alanı var mı ki, göremedim" |
| G92 | 🎵 Mr. Anduv! FM: oyunlarda Emre'nin kendi şarkıları. Ana menüde açılış teması (oyuna uyan şarkının ilk 75 sn'si, yumuşak döngü), oyun içinde radyo düğmesi (dokun aç/kapat, basılı tut sonraki; klavye R/N), istasyon jingle'ı, şarkı adı şeridi, uyarıda müzik kısılır, Ayarlar'da müzik sesi; kullanıcının kapattığı radyo kendiliğinden açılmaz. Ortak modül `www/muzik/mranduv-fm.js` (kaynak emreanduv/kervan-yolu); oyuna uyan 12 şarkı uygulamada (~29 MB), 123 şarkının hepsi emreanduv.github.io/muzik/ (`katalog.json`) üzerinden çevrimiçi. Hazırlık: `araclar/muzik-hazirla.py` (-14 LUFS, AAC 96k) | KV 1.0.0 (13) · 22 Kas 2026 | Emre: "açılış müzikleri, soundtrack, oyun içi radyo"; 123 şarkının hepsini bütün oyun ve uygulamalarda kullanma izni |
| G93 | 📷 Fotoğraf modu: molada düğme ya da F tuşu; oyun durur, serbest yörünge kamerası (sürükle döndür, iki parmakla yakınlaş), arayüz gizlenir, çek ve paylaş (`@capacitor/share`, yoksa indir); köşede küçük "Bir Mr. Anduv! yapımıdır." imzası | KV 1.0.0 · 23 Kas 2026 (`www/index.html` FOTO, fotoAc/fotoCek/fotoPaylas) | Oyuncunun kendi çektiği görüntü bedava tanıtımdır; ETS2 topluluğunun en çok paylaştığı şey |
| G94 | Yayın öncesi kontrolde betik söz dizimi denetimi: `node --check` satır içi ana betiğe ve `www/js/*.js`'e uygulanır; hatada derleme durur | KV 1.0.0 · 23 Kas 2026 (`araclar/yayin-kontrol.sh`) | Derleme 21 tek bir tırnak hatasıyla açılmayan oyun olarak TestFlight'a gitti |
| G95 | 🚗 Gerçekçi trafik araçları kiti: yan profilden çıkarılmış gövdeler (sedan, hatchback, SUV, çift kabin pikap, dolmuş, otobüs, tır, traktör), cam düzlemleri, Türk plakası, lathe lastik + jant dokusu; davranış: fren lambası, gece farı, yol verirken dörtlü, dönen ön teker, frende öne yatma; eskort ve polis LED tepe lambası | KV 1.0.0 · 23-24 Kas 2026 (`www/js/araclar.js`) | Emre: araçlar ETS2'ye rakip olacak kadar gerçekçi olsun |
| G96 | Uyarı ve anons gerçek olaya bağlı: telsiz "karşıdan tır geliyor" ancak gerçekten gelen araç varken konuşur; dünyada olmayan şey için uyarı verilmez | KV 1.0.0 · 23 Kas 2026 (telsizLogic, `G.trSgn`, `c.tlz`) | Emre: "karşıdan tır geliyor diyor ama gelen bir şey yok" |
| G97 | Köy hayatı (evren simgesi): köy evlerinin önünde çay masası, oturan iki yaşlı; araç yaklaşınca el sallarlar | KV 1.0.0 · 24 Kas 2026 (`www/js/genis.js` koyKur, insan) | Yol oyunlarında Anadolu köyünü hissettirmek; tema yazıyla değil sahneyle |
| G98 | Her adımda gerçek süreç: liman tahliyesi, gümrük muayenesi, çıkış belgesi, özel yük izni, gece şartı, polis/jandarma refakati, kantar ve akaryakıt; serbest modda da süreç var (bedelsiz) | KV 1.0.0 · 22-23 Kas 2026 | Emre: gerçeklik ve gerçek veri her yerde önemli; belge her seferinde sorulmalı |
| G99 | 🍂 Gerçek mevsim: dünya cihazın takvimine göre (eylül–kasım yapraklı ağaçlar sararır); oyuncunun penceresinden gördüğüyle aynı mevsim | KV 1.1 · 24 Kas 2026 (`www/index.html` crown2) | Gerçeklik her yerde: oyun dünyası bugünle aynı |
| G100 | Uzun mini oyunlarda "operatöre bırak / atla" düğmesi: hemen biter, yalnız prim verilmez; zorunlu beceri anı oyuncuyu kilitlemez | KV 1.1 · 24 Kas 2026 (`www/js/santiye.js` montaj) | Montaj mini oyunu proje akışını tıkadı (test) |
| G101 | 3B yol şeridi arazi ızgarasından değil kendi yükseklik profilinden çizilir; arazi yolun iki yanında ızgara hücresinden geniş düzlenir. Yol dalgalanmaz, araç asfalta gömülüp çıkmaz | KV 1.1 · 25 Kas 2026 (`www/index.html` yol şeridi `RY[i]`, düzleme `sstep(17,44,rd)`) | Emre: "tır karayolunun içine girip çıkıyor, sanki suda gidiyor" |
| G102 | **Katı cisim kuralı (genel):** hareket eden her araç dünyadaki her katı cismin içine giremez; tek yerde liste (`katiListe`) + 3B yerel kutu sınaması (`katiVar`), yeni cisim yalnız listeye eklenir; otomatik denetim her aracı her cisme 8 yönden sürer. İki yön de kapalı: hareket eden cisim (tren, trafik) de araca giremez (`aracaDegiyor`). Yeni hareketli şey eklerken üç adım: listeye ekle, hareketinde sına, denetime senaryo ekle. Hatalar tek tek değil kuralla çözülür | KV 1.1 · 25 Kas 2026 (`www/index.html` KATI CİSİMLER, `araclar/testler/kati-denetimi.py`) | Emre: "tek tek değil, bir mantık, bir bakış açısı olarak oturtmalısın" (forklift önce tırın, sonra kasaların içinden geçti) |
| G103 | Gider ve ceza tavanı ödüle oranlı (ör. yol düzenlemesi navlunun en çok %12'si); oyuncunun elinde olmayan bekleme (engel, hemzemin, manevra) gecikme sayılmaz; tek hatada net kazanç sıfırlanmaz | KV 1.1 · 24 Kas 2026 (`www/js/etut.js` olcek/acilBedel) | Emre'nin sefer raporu: 47 bin navluna 40 bin acil düzenleme |
| G104 | Yol kenarı işleri cepte: akaryakıt, kantar, zincir takma ana yolda değil sağdaki asfalt cepte; öncesinde mavi P levhası ve mesafe; uzun yük cebin hizasında yolun sağına çekip durur | KV 1.1 · 24-25 Kas 2026 (`www/js/cep.js`) | Test eden arkadaş: "ceplere girip halledip tekrar ana yola çıkmak" |
| G105 | Her teslimattan sonra vinç işi: takılacak parça montajla takılır, takılamayan yük istif sahasına indirilir (GAZ'a basılı tut, rüzgâr sınırı); atla düğmesi primsiz | KV 1.1 · 24 Kas 2026 (`www/js/santiye.js`) | Emre: "her teslimattan sonra mı yapsak, baya eğlenceli oldu" |
| G106 | 🛡️ Donma koruması (VR/canvas): kare döngüsü try/catch, hata olursa kare yine çizilir ve maç/sahne yeniden kurulur (three.js `setAnimationLoop` hata sonrası bir daha kare istemez → gözlükte donma); büyük modül inmezse 3 sn arayla yeniden dene, "Bağlantı bekleniyor"; eski figürlerin GPU belleği bırakılır; 3B ses dinleyicisi `.value` ile (her kare `setValueAtTime` yok); satın alma penceresine 90 sn bekçi | CBM VR 1.0.1 · 26 Kas 2026 (emreanduv.github.io `cbm-vr/index.html`, `ses.js`) | Meta VRC.Quest.Functional.1 ("crash/unresponsive") reddi |
| G109 | 🔔 Oyunun dünyasından yerel bildirim: oyun kapanınca 1, 3 ve 6 gün sonrası için oyunun kendi dünyasından gerçekçi haberler planlanır (Kervan Yolu: "İç Anadolu: temel betonu dökülecek. Ankraj kafesi gecikirse beton ekibi boşa bekler"). Sunucu yok, veri toplanmaz (`@capacitor/local-notifications`). İzin ilk başarıdan sonra kibarca sorulur (açılışta ya da oyunun ortasında asla); Ayarlar'da aç/kapa; "Verilerimi sil" planlananları iptal eder; uygulama öne gelince bekleyenler temizlenir. Bildirime dokununca o habere bağlı iş açılır (Kervan Yolu: acil sefer, +%25 prim). Metinler TR/EN, oyunun sesiyle; reklam ya da "geri dön" yalvarması değil. Gizlilik politikasında "Bildirimler" paragrafı (TR + EN). Ortak çekirdek: emreanduv/kervan-yolu `www/bildirim-ortak.js` | KV 1.1.6 · 28 Kas 2026 (`www/js/bildirim.js`) | Emre: "ilk bildirim geldi ve çok hoşuma gitti… tüm oyun ve uygulamalarımızda bu tarz bildirimler olsun mutlaka" |
| G110 | 📳 iPhone'da çalışan titreşim: `navigator.vibrate` iPhone/iPad'de yoktur, oyunların titreşimi iOS'ta hiç çalışmıyordu. Ortak çekirdek `titresim.js` uygulama içinde `@capacitor/haptics` ile titretir (iOS + Android), eski `navigator.vibrate` çağrılarını sarar (eski kod kendiliğinden iPhone'da çalışır), bağlı oyun kolunun motorunu da titretir. `Titresim.hafif/orta/agir/basari/hata`; başarı anında (`BildirimOrtak.basari()` yanında) `Titresim.basari()`. Ortak çekirdek: emreanduv/kervan-yolu `www/titresim.js` (birebir kopyalanır; paket `@capacitor/haptics`, Capacitor ile aynı ana sürüm) | KV · 29 Kas 2026 haftalık kalite taraması | 29 Kas taraması: 17 üründen yalnız 3'ünde haptics vardı |
| G111 | 🎮 Ortak oyun kolu çekirdeği: Gamepad API'den okunan kol, oyunun zaten bildiği klavye tuşlarına (e.code, keyCode dahil) çevrilir; WASD + oklar kuralına uyan her oyun kendiliğinden kolla oynanır. Menülerde (isteğe bağlı) yön haçı görünen düğmeler arasında gezer, A basar, B geri; ilk odak ana düğme. Kol bağlanınca kısa yazı. Nasıl Oynanır'da kol tuşları TR + EN. Steam'e gidecek her üründe şart. Ortak çekirdek: emreanduv/kervan-yolu `www/oyun-kolu.js` (birebir kopyalanır, `OyunKolu.kur({esle, menu, ilk, geriMenu})`) | KV · 29 Kas 2026 haftalık kalite taraması | Kervan Yolu Steam'e gidiyor ama kol desteği yoktu; Demir Kağnı yardımında "kolla da oynanır" yazıyordu, kodda yoktu |
| G112 | 🏪 İlk App Store sayfası tek betikle: emreanduv/demir-kagni `araclar/asc_magaza.py` + `magaza.yml` (`store/MAGAZA` itilince): sürüm, derleme, TR/EN metin, alt başlık, gizlilik/destek (vitrin), iPhone 6.7" + iPad 13" görseller, inceleme notu, kategori, yaş derecelendirmesi (bütün alanlar tek istekte), içerik hakları, ücretsiz indirme, satış bölgeleri (Çin anakarası hariç) ve **Tam Sürüm IAP** (tek seferlik 1,99 $: metin, fiyat, bölgeler, inceleme görseli). İncelemeye göndermez. Gönderilmemiş her yeni ürün (Gökalp, Denge…) bunu kopyalayarak açılır | Demir Kağnı · 1 Ara 2026 | Her yeni üründe sayfa elle ve eksik dolduruluyordu; IAP hiç açılmamıştı |
| G113 | 🤖 Android uyarlanır simge zemini `@color/ic_launcher_background` olmalı (`@mipmap/...` dosyası yoksa paket derlenmez). Tulpar şablonunda hata vardı; kopyalayan Demir Kağnı'da derleme durdu | Demir Kağnı · 1 Ara 2026 | Tulpar ve Gökalp Android paketi derlenmiyordu |

## Durum matrisi

| | KM | CBM | MA | KY | TY | TU | GÖ | LH | TO | HK | KR | NS | YR | YY | KV |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G01 rehber | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G02 nasıl oynanır | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G03 puan | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G04 paylaş | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G05 bize yaz | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G06 verilerimi sil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G07 ASO | ⏳ | ? | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | ✓ |
| G08 dil sorusu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G09 sade varsayılanlar | ✓ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | ? |
| G10 yayın öncesi kontrol | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G11 Türkçe yazı / iOS işaret | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G12 ortak panolar | ✓ | ✓ | — | — | — | — | ? | — | — | — | — | — | — | ✓ | ✓ |
| G13 tek ad | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G14 telefon ölçüsünde deneme | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ✓ |
| G15 parmakla kaydırma / ana eylem görünür | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | ? |
| G16 Godot yedek yazı | ✓ | ✓ | — | — | — | ? | ? | — | ? | ? | ? | — | — | — | — |
| G17 düzenleme + paket | ✓ | ⏳ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G18 haftalık kadro | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G19 hareket yumuşatma / eğim | ✓ | ✓ | — | ? | ? | ? | ? | ? | — | ? | — | — | — | — | ? |
| G20 titreşim / vuruş ağırlığı | ✓ | — | ? | ? | ? | ? | ? | ? | ? | ? | — | — | — | ⏳ | ? |
| G21 klasik kumanda | — | — | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | ? | — |
| G22 gece/gündüz | ✓ | ⏳ | — | — | — | — | — | — | — | — | — | — | — | — | ✓ |
| G23 yüz ve saç | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G24 ortak karakter görünüşü | ? | ? | — | ? | ? | ✓ | ⏳ | ✓ | — | ✓ | ? | — | — | ✓ | — |
| G25 İngilizce içerik | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G26 Apple yeni uç noktalar | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | ? | ? |
| G27 transfer talebi | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G28 talimat + roller | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G29 oyun anlayışı | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G30 tesisler | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G31 söylentiler | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G32 sezon ödülleri | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G33 istatistik ekranı | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G34 xG / maç analizi | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G35 scout + veri analisti | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G36 soyunma odası | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G37 sözleşme maddeleri | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G38 vuruş yönü (izleme) | ? | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G39 pipefail dersi | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ? |
| G40 oynanabilir 2. ligler | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G41 modern 3D görünüm + insan/yaratık kiti | — | — | ? | ⏳ | ⏳ | ? | ? | ? | ? | ? | — | — | — | ⏳ | — |
| G42 görsel kalite tabanı (kalem + kadro + netlik) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ? | ⏳ | ✓ |
| G43 WASD + oklar | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | ✓ |
| G44 klasik içerik köprüyle (yeni görünüm) | — | — | ? | ⏳ | ✓ | ? | ? | ? | ? | ? | — | — | — | — | — |
| G45 dik ekranda manzaralı savaş/üst şerit | — | — | — | ? | ⏳ | ? | ? | ? | ? | ? | ? | ? | ? | — | — |
| G46 çizim ara değeri | ✓ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | — | ? | — |
| G47 milli takım menajerliği | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G48 yürüyerek uçtan uca deneme | ? | ? | ? | ⏳ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ⏳ | ✓ |
| G49 VR rahat hareket + ışın | ? | — | — | — | ✓ | — | — | — | — | — | — | ? | — | ⏳ | ? |
| G50 yalnız milli takım kariyeri | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G51 kalıcı arşiv (tablolar, transferler, karşılaştırma) | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G52 canlı transfer dönemi | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G53 telefonda tablo yatay kaymaz | ? | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | — |
| G54 camia: başkan, kurul, tribünler, kongre | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G55 gelen teklifler (kabul/pazarlık/ret) | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G56 SD sezon içi sözleşme uzatma | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G57 ülkeye göre derbi | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G58 kurul toplantısı ve kulübün işleri | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G59 federasyon, hakem/VAR, disiplin, medya | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G60 taktik kamera | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G61 tekrar şeridi ve durum çubuğu (telefon) | ? | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | — |
| G62 kariyer yaz kampında başlar, değişiklik ilk ekranda görünür | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | ? | — |
| G63 gerçek veriyle kalibrasyon (kaynaklı rakamlar) | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | ⏳ | ✓ |
| G64 gerçek ölçekte ekonomi | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G65 arama ve milli takım sayfaları | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G66 scout merkezi ve SD'ye otomatik | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G67 taksitli bonservis | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G68 kararda oyun durur, mesaj gezintisi | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G69 sürpriz transfer | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G70 kurala uyum (SD) | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | ✓ | — |
| G71 kadro bildirimi (federasyon + UEFA) | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | ⏳ | — |
| G72 kulüp ekosistemi (aylık rapor, birimler arası bağ) | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G73 teknik ekip ve scout ağı | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G74 gerçek veriye geçiş (yetişme, FIFA 2027) | — | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G62 3D bellek/ışık havuzu/telefon kalitesi | ? | ? | — | ? | ✓ | ? | ? | — | ? | ? | ? | ? | — | ? | ? |
| G63 netlik: dpr 3 denemesi, RenderTexture yok | — | — | — | ✓ | ⏳ | ? | ? | ? | ⏳ | ⏳ | ⏳ | — | — | ⏳ | ? |
| G70 ücretsiz indir + Tam Sürüm 1,99 $ | ? | ? | ? | ⏳ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | — | — | ✓ | ✓ |
| G71 netlik koruması (kare süresine göre) | ? | — | — | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ⏳ | — | — | ⏳ | — |
| G75 ekran uyanık | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G76 UEFA finansal sürdürülebilirlik | ⏳ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G77 ses arka plandan dönüş, hız hatırlama | ✓ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⏳ | ? |
| G78 gerçek isim, türetilmiş ad (bütün roller) | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G79 ortak yüz çizicisi (addan portre) | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — | — |
| G80 1923 bölüm görev üreteci | — | — | — | — | — | — | — | — | — | — | — | — | — | ✓ | — |
| G81 yol kenarı evren simgeleri | ⏳ | — | — | — | — | ? | ? | — | — | ? | — | — | — | ✓ | ✓ |
| G82 piksel cilası (keskin büyütme, ışık/sis/yağmur/yansıma) | ? | — | — | — | — | — | — | — | — | — | ✓ | — | — | — | — |
| G83 VR rahatlığı (kararma, kenar gölgesi) | ? | — | — | — | ✓ | — | — | — | — | — | — | ? | — | ⏳ | ? |
| G84 cihazlar arası kayıt (iCloud) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ |
| G85 menüler kutuya sığar | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ? |
| G82 açılış serbest modda | ⏳ | ⏳ | ⏳ | ? | ? | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | — | — | — | ✓ | ✓ |
| G86 dik kumandada güvenli alan | — | — | — | ✓ | ✓ | ? | ⏳ | ✓ | ✓ | — | — | — | — | — | — |
| G87 piksel yazıda büyük İ noktası | ? | ? | ? | ⏳ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | — |
| G88 iPad dikte çerçeve sığar | — | — | — | ⏳ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ? | ? | ? | ? | ? | — |
| G89 App Store dilinde Türkçe | ? | ? | ⏳ | ? | ? | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ✓ |
| G90 ses koruyucu v3 (JS + iOS + Android) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G91 uyarı ne yapılacağını söyler | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ |
| G92 Mr. Anduv! FM (açılış teması + radyo) | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ? | ? | ✓ | ✓ |
| G93 fotoğraf modu | — | — | ? | ⏳ | ⏳ | ⏳ | ? | ⏳ | ? | ? | — | — | — | ⏳ | ✓ |
| G94 yayın kontrolünde betik söz dizimi (node --check) | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ |
| G95 gerçekçi trafik araçları kiti (araclar.js) | — | — | — | — | — | — | — | — | — | — | — | — | — | ⏳ | ✓ |
| G96 uyarı gerçek olaya bağlı (sahte uyarı yok) | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | — | ? | ✓ |
| G97 köy hayatı: çay masasında el sallayan yaşlılar | — | — | — | — | ? | ? | — | — | — | — | — | — | — | ⏳ | ✓ |
| G98 her adımda gerçek süreç (belge, izin, gümrük) | — | — | — | — | — | — | — | — | — | — | — | — | — | — | ✓ |
| G99 gerçek mevsim (cihaz takvimi) | — | ? | ? | ? | ⏳ | ⏳ | ? | ? | ? | ? | ? | — | — | ⏳ | ✓ |
| G100 uzun mini oyunda atla/operatöre bırak | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | — | ? | ✓ |
| G101 yol şeridi kendi profilinden, arazi geniş düzlenir | — | — | ? | ? | ? | ? | ? | — | ? | ? | ? | — | — | ? | ✓ |
| G102 katı cisim kuralı + içinden geçme denetimi | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | — | — | ? | ✓ |
| G103 gider/ceza tavanı ödüle oranlı, elde olmayan bekleme gecikme sayılmaz | — | ? | ? | — | — | — | — | — | — | — | — | — | — | ? | ✓ |
| G104 yol kenarı işleri cepte, öncesinde P levhası | — | — | — | — | — | — | — | — | — | — | — | — | — | ? | ✓ |
| G105 teslimattan sonra vinç işi | — | — | — | — | — | — | — | — | — | — | — | — | — | — | ✓ |
| G106 VR/canvas donma koruması | ⏳ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ⏳ | — | ? | ? |
| G107 gerçek veri harita: OSM yol + Copernicus DEM arazi + OSM yerleşim/türbin, ölçek 1:1, akan karo dünyası (Kervan Yolu harita-2 `js/rota.js`, `js/dunya.js`) | — | — | ? | — | — | ? | — | — | — | — | — | — | — | ⏳ | ⏳ |
| G108 takılma yok: sürünme vitesi, kaçırılan zorunlu durakta düğme, aynı yerde ikinci kurtarmada çekici, rampa denetimi (Kervan Yolu 1.1.6 `araclar/testler/rampa-denetimi.py`) | — | — | ? | — | — | ? | — | — | — | — | — | — | — | ⏳ | ✓ |
| G109 oyunun dünyasından yerel bildirim (kodda; mağazaya her ürünün bir sonraki sürümüyle. Ayrıca Demir Kağnı ✓, Yel Kanadı ✓ ama Ayarlar satırı tuval Ayarlar ekranı gelince) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G110 iPhone'da çalışan titreşim (`titresim.js` + `@capacitor/haptics`) | ✓ | ⏳ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G111 oyun kolu (Gamepad API; çekirdek `oyun-kolu.js`) | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | ✓ | ✓ |

## Notlar

- **KM** G15: `km3/ana.gd` `_kaydirma_girdi`, `_menu_kolon` (1.7.2). G16: `km3/yazi/simge.ttf`. G17: `km3/motor/duzen.gd`, Klasik `kmd*`. G18: `.github/workflows/km-kadro.yml`, emreanduv.github.io `km3-web.yml`. G07: mağaza metinleri 28 lige göre yazıldı (`store/magaza-metinleri.md`), mağazaya konması Emre'nin onayında.
- **CBM** G16, G19, G23: Modern maç görünümü KM3 web derlemesi olduğu için bir sonraki CBM derlemesiyle gelir (✓ kodda, mağazada sonraki sürüm). G17: CBM'in kendi editörü ve veri paketleri var; KM paketiyle (`KMPAKET1`) ortak biçim bekliyor. G22: izleme ekranında maç saati seçimi bekliyor.
- **KY, TY** G11: yayın öncesi kontrolde `turkce-yazi-kontrol.py` çağrısı görünmüyor (14 Kas taraması); eklenmeli.
- **G46**: KM `km3/ana.gd` `_gorunen`, `_gorunen_top` (deneme `km3/dene/akis_dene.gd`: ekran hızı sıçraması 1,82 → 0,19 m/s). CBM izleme modu (`motor/dis_mac.gd`) kareler arasında zaten harmanlıyordu. Phaser/tuval oyunlarında sabit adım kullanılıyorsa aynı ders uyar; taranınca doldurulur.
- **G21** listesi CLAUDE.md'deki "Klasik kumandalı oyunlar listesi"nden alındı (Gökalp 13 Kas'ta eklendi).
- **14 Kas taraması** (TU, LH, TO, HK, KR, NS, YR, KY, TY): G01–G06, G08, G10, G11 kodda arandı ve dolduruldu. GÖ deposu bu oturumda yoktu, `?` kaldı.
- **G11** 14 Kas: `araclar/turkce-yazi-kontrol.py` (HTML varlığı `&#xFE0E;` da kabul edilir) KY, TY, LH, TO, HK, KR'ye kondu ve yayın öncesi kontrolden çağrılıyor. KY 1.4.1, LH 1.4.1, HK 1.3.2'de iPhone ok işaretleri düzeltildi.
- **YR** G08/G25 ✓ (1.4.0, 18 Kas): ilk ekranda dil sorusu; İngilizcede telifsiz Pickthall (1930) ve Yusuf Ali (1934) mealleri (`www/data/en.json`, `tools/ingilizce_meal.py`), İngilizce arama dizini ve kavramlar (`www/js/en-kavram.js`), arayüz sözlüğü `tools/ceviri`. G10/G11 ✓: `araclar/yayin-kontrol.sh` + `turkce-yazi-kontrol.py`, iOS iş akışının başında.
- **G24** HK 1.3.2: Yelbegen iki başlıydı, yedi başlı yapıldı. GÖ'de güncellenmeli (evren kitabı 4c).
- **G25** NS 1.2: Tam Metin 1929 İngilizce baskısı (Leipzig), 398 kısımla hizalı; Salon ve VR dahil.
- **G26** KM `araclar/asc_iap.py` v2 yerelleştirmelere geçti (şema 4.6'dan doğrulandı; yalnız yeni ürün kurulurken çalışır, canlı denenmedi). legend-heads `asc-ad-degistir.yml` (mağaza adı) ve `asc-sema.yml` (uç nokta arama).
- **CBM** 14 Kas (4.9.0–4.9.9): G27–G37 FM derinliği yol haritası; her yeni ekran 390×844 ve 844×390'da denendi (G14 ✓). Kod: `core/iliski.js` (talep), `core/taktik.js` (ROL, TALIMAT), `core/tesis.js`, `core/soylenti.js`, `core/oduller.js`, `core/istatistik.js`, `mac/motor.js` (xG ayarı, şut kaydı), `core/muzakere.js` (bilgi yüzdesi, scout raporu, sözleşme maddeleri), `core/dinamik.js`. KM'de G29 (`km3/ana.gd` sec_zih, `motor/mac.gd`), G32/G33 KM3 lig modunda zaten vardı. G34 KM3 ✓ (14 Kas): maç raporunda "Gol beklentisi (xG)" satırı; `motor/mac.gd` xg_hesap (CBM modeli + baskı payı, XG_K=2.4 bu motorun gol oranına ayarlı; `dene/xg_dene.gd` 10 maçta ölçer).
- **G39**: yerel derleme + kopyala + itme zincirlerinde `set -o pipefail`; ürünlerin derleme iş akışlarında da `| tail`/`| tee` ardından hata yutulmuyor mu bakılmalı.
- **G40** CBM 4.10.0: `core/altlig.js` altKadroHazirla, `core/sezon.js` serbestKur (2. lig fikstürü), `core/kariyer.js` (çıkma/düşme kararı). KM3 lig modunda 2. lig yok; eklenebilir (⏳). Gerçek 2. lig kadroları (openfootball en.2 + Wikidata) deneme koşusu yapıldı (14 Kas, `LIGLER=en2,tr2` ile, yalnız `deneme.json`): en2 24 kulüp / 672 oyuncu, mevki %97; tr2 20 kulüp / 583 oyuncu, mevki %49 (kalanı tahmin). Oyuna girmesi için: `uyumlu()` bilinmeyen ligi reddettiği için haftalık koşuya katılmıyor; oyunda altlig kurgusal kulüpler yerine bu kadroları eşleyecek bir yol ve tr2 mevki iyileştirmesi gerekiyor.
- **G41** TY: `hd-onizleme/` (Vite + three.js). Yaratık kiti `src/kit.js` (79/114 tür), insan kiti `src/karakterler.js` `insan()`; ilerleme `hd-onizleme/PLAN.md`. KY'ye (Phaser, yandan platform) uyarlarken: aynı kitler, yandan kamera, klasik bölüm verisinden 3D bölüm; Emre önerdi (14 Kas). TU, GÖ, LH, TO, HK, MA'ya uyup uymadığı ürün taranınca yazılacak. KM zaten 3D (Godot).
- **G42** KY dal `cizim-hd`: `src/netlik.js` (WebGL viewport/scissor S ile, `hdDoku` mantıksal ölçüde yüksek çözünürlüklü doku), `src/cizim/kalem.js`, `src/cizim/kadro.js`, `src/cizim/oba.js`. TU/GÖ ✓ (`www/gorsel.js`, 14 Kas). KR'de piksel kimliği korunur (yalnız ışık/netlik cilası). KM'de Klasik piksel oyuncular kalır; KM+CBM'e yüz/arma/kupa/pano. Sıra ve durum: `evren/CIZIM-PLANI.md`. **Ders (15 Kas):** tuval degradesinde sönüşü `rgba(0,0,0,0)`'a yapma; ara tonlar griye kayar (karda/kumda kirli gri hale). Aynı rengin `…,0)` hâline söndür (KY `src/cizim/*.js` `leke` düzeltildi). Gradyanlı parıltı/hale yazan her oyunda bakılmalı. **Tuval (2D canvas) oyunlarında yöntem (TY 2D, 15 Kas, dal `cizim-2d`):** tuval CSS genişliği × dpr ölçüsünde kurulur, çizim `setTransform(S)` ile mantıksal pikselde kalır (`src/netlik.js`); eski piksel kalıbın kendisi (ölçü ve anahtar) yerinde kalır, yanına `__hd` olarak 6× vektör çizim asılır ve `drawImage` yaması onu yumuşatmayla çizer: oyun kodundaki `im.width`/kaynak dikdörtgenleri hiç değişmez. Ortak kadroya arkadan (`p.arka`), yandan (`insanYan`) ve yürüme adımı (`p.adim`) eklendi (KY `cizim-hd`). **Tek tip kontur ve kenar ışığı (Legend Heads 1.5.0, 18 Kas):** karakteri ayrı tuvale çiz; kontur = çizimi 10 yöne `kalınlık×k` kaydırıp üst üste bas + `source-in` ile kontur rengi (saç, sakal, miğfer dahil bütün siluet aynı kalınlıkta); kenar ışığı = çizim − (ışıktan uzağa kaydırılmış çizim), `source-in` ışık rengi, `source-atop` ile geri bas. Yarı saydam haleler (Ra'nın güneşi) bu tuvalin dışında çizilir, yoksa onlara da kontur çıkar (LH `www/index.html` `hdCiz`). **Godot'da ortak 2B çizici (KM3 panoları, 19 Kas):** JS çiziciyi GDScript'e elle taşımak yerine aynı `pano.js`'i Playwright'ta çalıştırıp doku (webp, mipmap, `detect_3d/compress_to=0`) üretmek birebir aynı görüntü verir ve iki kopya ayrışmaz (kaptan-mecit `araclar/afis-uret.mjs`); çizim veriye bağlı değilse (afiş, rozet) bu yolu seç, addan değişen çizimde (yüz, arma) Godot portu (`yuz.gd`, `arma.gd`) gerekir.
- **G44** TY HD (15 Kas): `hd-onizleme/araclar/klasik-kopru.js` (Vite `resolveId`: klasik `src/` içinden gelen `./motor.js`, `./savas.js`, `./menuler.js`, `./rehber.js`, `./dunya.js`, `./bulut.js` → `hd-onizleme/src/kopru/`), `src/akis.js` (klasik `Dunya.prototype` yöntemleri 3D kişi/oyuncu/harita ile). Klasik `src/` hiç değişmedi; `durum.js`, `veri.js`, `dil.js`, `ses.js`, `grafik.js` olduğu gibi. KY'ye modern görünüm gelirse aynı yol (bölüm verisi ve olaylar klasikten).
- **G45** TY 2D dal `cizim-2d` (B0f): `src/cizim/savaszemin.js` (`savasZemini`, `savasBolgesi`: bozkır/orman/kaya/kıyı/iç/mağara; durağan katman gerçek pikselde saklanır, zerre/yaprak canlı). Sahne `ustDoldurur = true` derse `motor.js` üst şeridi düz renkle boyamaz, sahne negatif y'ye kendi çizer. Ek ders: `t()` çok satırlı metni (rehber kartı "BAŞLIK\ngövde") sözlükte bütün olarak bulamazsa satır satır çevirmeli; yoksa İngilizcede başlık çevrilip gövde Türkçe kalıyordu (`src/dil.js`). TY main'e B5'te gelir.
- **G47** CBM 4.11.0: `core/millitakim.js` (teklif, planla, eleme/turnuva, sonucIsle, federasyon güveni), `ui/milliTakim.js`, `core/milli.js` (yönetilen ülkenin çağrısı ve katılımı menajerin kararından), test `test/millitakim.test.mjs`. Milli maçlarda oyuncu rolü kullanılmıyor (kısa kamp; rolleriSec bek rolleri ölçümde yöneten tarafı zayıflattı, ayrıca bakılacak). KM (16 Kas): `araclar/cbm-veri/km28.mjs` en güçlü 32 ülkeyi 'mt' (Milli Takımlar, kıta "Milli") ligi olarak üretir; Klasik ve Modern'de hazırlık maçı ve lig ile oynanıyor, haftalık kadro aktarımında yenilenir. Kalan (⏳): KM3 turnuva modu (Dünya Kupası usulü grup + eleme).
- **G48** TY HD (16 Kas): `hd-onizleme/araclar/dilim-dene.mjs` (Playwright; klasik karo yolu BFS, uzun otu dolaşır, konuşma/menü/dövüşte A, güçlü hamle başa, konuşma dökümü `konusmalar.txt`). İlk koşuda dört aksaklık buldu (bkz. HD-GUNLUK 16 Kas).
- **G49** TY HD (16 Kas): `hd-onizleme/src/xr.js` (çubuklar, dönüş, ışın), `src/vrpanel.js` (dünyaya sabit levha, düğme alanları), `araclar/vr-dene.mjs` (IWER ile yürüme/dönüş/ışın/dövüş denemesi). KM VR ve NS Salon VR'da benzeri var mı taranmadı.
- **G50–G53** CBM 4.12 (16 Kas, Emre'nin 13 saatlik uçak testi sonrası): `core/millitakim.js` + `ui/milliTakim.js` milliYeniEkran (issiz.neden 'milli'), `core/arsiv.js` + `ui/arsiv.js` (D.trArsiv dizi kayıt, D.sezonArsiv, D.kulupSezon), `core/sd.js` pencereAc/pencereGunu/pencereBitir + `core/pencere.js` (gelen kutusu ve haberler). KM'de lig modu için arşiv ve milli takım kariyeri uyar (⏳). Aynı testten diğer notlar: TY oda ekranında üst/alt siyah bant ve arkadaş seçiminde karışık çizim (G45/G42 işinde), TY savaşta hamle menüsü oyuncu kutusunu örtüyor; TO (Deli Dumrul) yatayda iki yanda siyah bant; CBM gelen kutusunda başlık saat alanına biniyor, gol tekrarında şerit düğmeleri örtüyor, izleme kamerası çok yakın (CBM'de sırada).

- **G83** TY HD (21 Kas): `hd-onizleme/src/vrrahat.js` (kameraya bağlı iki tam ekran perde: kararma ve kenar gölgesi; dolly dönünce/sıçrayınca kararır), `src/xr.js` (ışın yeni düğmede işaretler + `titret`). KM VR ve NS Salon VR'da benzeri taranmadı.
- **G62** TY HD (16 Kas): `hd-onizleme/src/bellek.js` (`birak`, `kalici`, ışık havuzu), `src/sahne.js` (telefon kalitesi, `cozunurlukIndir`), `main.js` (`kareOlc`, `#olcum` ekran ölçümü), `araclar/bellek-dene.mjs` (90 haritayı üç tur yükler, geometri sayısı büyümemeli). three.js kullanan her 3D üründe (NS Salon VR? KY modern görünümü gelirse) aynı kurallar; KM/CBM Godot'ta ayrıca taranacak.
- **G42/G63** KY 1.5.0 (17 Kas): `cizim-hd` main'e alındı (A1–A8). Denemede Ergenekon telefon ölçeğinde (S=3) ve yan ekranda simsiyahtı: netlik.js'in GL sarmalı Phaser `renderTexture` çerçeve tamponuyla uyuşmuyor. Karanlık örtü yarım çözünürlüklü 2D tuval dokusuna çevrildi (`src/scenes/Ergenekon.js`). Topçular ve Hisar'a netlik taşınırken RenderTexture/DynamicTexture araması yapılmalı ve deneme `deviceScaleFactor: 3` ile yapılmalı.
- **KM 1.7.5 / KM3 0.10.8** (18 Kas): G78 başkan ve teknik direktör adları CBM dünyasının `yonetim` alanından (gerçek veriden isim bozmayla; `araclar/cbm-veri/km-yaz.py` 5. adım, camia.json 5. alan TD, yılın teknik direktöründe TD adı). G77 KM3 web kabuğunda Godot AudioContext izlenir; gizlenince askıya alınır, dönünce ve ilk dokunuşta yeniden başlatılır (`km3/export_presets.cfg` head_include). G39 GitHub iş akışlarında bash varsayılan `-eo pipefail`, `modern-al.sh` `set -euo pipefail`.
- **G44/G48** TY HD (18 Kas): harita turu (`hd-onizleme/araclar/harita-turu.mjs`): bütün haritalar açılır, her kişiyle konuşulur, sayfa hatası/takılma yazılır; yürüyüş botunun yetişmediği sonraki bölümlere hızlı bakış. Köprü dersi: klasik girişin anlamı da taşınmalı; klasik `Secim`'de B son seçeneği seçiyordu, HD menüsünde karşılığı yoktu, dükkândan B ile çıkılamıyordu. Üçüncü şahıs kameralı her 3D üründe (KY modern görünümü gelirse) binaların da ağaçlar gibi kamerayla oyuncu arasında açılması gerekir.
- **G79** CBM (18 Kas, dal `cizim-yuz` d97b25e): `www/yuz.js` (MAYuz.ciz/etiket; `<canvas class="yuz-p" data-yuz>` kendiliğinden, gerçek pikselde dolar). Oyuncu kartı, maçın yıldızı, teknik ekip, basın toplantısı; maç motorunda ten/saç addan (Modern 3B'ye de gider). Ders: Godot `String.hash()` = djb2 (5381, kod noktası, uint32) → JS'te `((h<<5)+h+c)>>>0` aynı sayıyı verir (Godot 4.3 ile denendi: "U. Çakel" → 460523820). KM (18 Kas, dal `cizim-yuz-km` 277894e): KM3 `km3/arayuz/yuz.gd` GDScript portu (özellikler JS ile birebir; Kadro, Ödüller, yılın TD'si, başkan, maç raporu yıldızı) ve KM Klasik (aynı yuz.js; rapor yıldızı, oyuncu kariyer kartı). Ders: Godot'da vektör degrade için üçgeni renk değişimine göre böl (ağırlık merkezi + en uzun kenar ortası hatası > 0,008 ise), kırpma `Geometry2D.intersect_polygons` / `intersect_polyline_with_polygon`, dolgu `RenderingServer.canvas_item_add_triangle_array`, kontur `draw_polyline(..., true)`; yüz başına ~3,6 bin üçgen, ~35 ms → sırayla karede 12 ms dilim. **F2 arma/kupa (19 Kas):** CBM `www/arma.js` → KM Klasik `www/klasik/arma.js` → KM3 `km3/arayuz/arma.gd` (aynı `Yuz.Kalem`; tohum kulüp id'si, üçünde aynı arma). Ders: Godot'da tam ekran perdeyi köke doğrudan Control olarak ekleme (çapalar Window altında boyut vermiyor, arayüz CanvasLayer'larının altında kalıyor) → `CanvasLayer(layer 120)` içine koy, boyutu `get_viewport_rect()`'ten al; radyal hale için iç içe daire değil üçgen yelpaze (merkez renkli, kenar saydam) — bant yapmaz.
- **G42 (ders, 19 Kas):** önbelleğe çizilen tuvalde hilal/oyuk `destination-out` ile açılmaz (alttaki zemini de deler, kara delik kalır); dış daireyi iç daire dışına `clip('evenodd')` ile kırpıp boya (`pano.js` → `hilal`).

- **YY (19 Kas 2026):** Yokuş Yolu 1.0.0 deftere girdi: G01–G15, G24 (Keloğlan evren görünüşü), G43, G70 (ilk 10 bölüm ücretsiz — Emre, 19 Kas: "5-10 bölüm yeter"; Tam Sürüm 1,99 $), G75 uygulandı; G80 (1923 bölüm görev üreteci) ve G81 (yol kenarı evren simgeleri) burada doğdu. Bekleyenler: G20 titreşim, G42 görsel taban denetimi, G48 uçtan uca deneme, G49 VR, G71 netlik koruması, G77 ses dönüşü. Klasik kumanda (G21) bu oyuna konacaksa önce Emre sorulur.
- **G42 (20 Kas, plan bitti):** bütün ürünlerde çizim işi yapıldı; KY, TY, TU main'de, ötekiler mağazada olduğu için ayrı dalda (dallar `evren/CIZIM-PLANI.md` sonundaki listede), birleştirme Emre'nin cihaz onayından sonra. **G82** KR dal `cizim-hd` a95c3b4 (`www/js/cila.js`): sahne `ek` (320×200) tuvalinde, `CILA.goster` ekrana basar; efektler `lighter` ile önbellekli titreşimli hale dokusu, sis 480 px dikişsiz doku kaydırma, yansıma arka plan önbelleğinden satır satır kopya. KM Klasik piksel oyuncularına uyar mı bakılmalı (?). Ek ders: mağaza görüntüsü aracı `localStorage.clear()` sonrası dil sorusu perdesini çekiyordu; araç dil ve rehber anahtarlarını yazmalı (KR `araclar/gorseller.py`) — dil sorusu olan her üründe bakılmalı.

- **YY (21 Kas 2026):** 1.0.1: takla/uçuş bölümlerine atlama rampaları ve daha çevik havada denge (bölüm 9 önceden geçilemiyordu; Emre fark etti). Ders: görevli bölüm üreteçlerinde her görev türü, oyuncunun ilk sahip olduğu araçla bir botla denenir (G80'e ek). G82 burada doğdu.
- **G90** (22 Kas 2026): bütün main dallarına kondu (KM main + `www/klasik`, MA, KY `public/`, TY `public/`, TU, GÖ, LH, TO, HK, KR, NS, YR + saat-vitrini/fırsat-akışı/gezi-pasaportu, YY; ayrıca Kervan Yolu, Denge, Demir Kağnı). Her ürünün bir sonraki derlemesiyle cihaza gider. CBM: champion-4 dalına da kondu.
- **KV sütunu** (24 Kas 2026): Kervan Yolu deftere eklendi. Evrenden derç: G84 iCloud eşitleme, G89 App Store dilinde Türkçe, G81 Malaklı (Kapadokya yolunda tıra eşlik eder; Sivas'ta Kangal zaten vardı), derleme 34. Kervan Yolu'ndan evrene: G93–G98.
- **KV 1.1 "Şantiye"** (24 Kas 2026, derleme 36–40): güzergâh etüdü ve deneme sürüşü (gerçek etüt raporu yöntemi), 80 m kanat, alçak uç çerçevesi, hemzemin geçit, geri manevra, vinçle montaj, gerçek mevsim (G99), atlanabilir mini oyun (G100).
- **G110** (29 Kas 2026, haftalık kalite taraması): `titresim.js` KM (`www/`, `www/klasik/`, `www/kafatopu/`), MA, KY (`public/`), TY (`public/`), TU, GÖ, LH, TO, HK, KR, YY, KV, Demir Kağnı, Denge, Yel Kanadı main'e kondu; paket `@capacitor/haptics` eklendi (Yel Kanadı Capacitor 6 → ^6). NS ve YR'de haptics zaten vardı (✓ önceden). Her ürünün bir sonraki derlemesiyle cihaza gider. CBM (champion-4) ⏳. Başarı dışındaki anlar (vuruş, gol, çarpışma) yalnız eski `navigator.vibrate` çağrısı olan oyunlarda (MA, LH, TO, KY, KM Klasik/Kafa Topu) ve Yel Kanadı'nda (darbe, Kara Kale) titrer; TU, GÖ, HK, KR, TY'de vuruş anlarına `Titresim.orta()` eklemek ⏳.
- **G111** (29 Kas 2026): `oyun-kolu.js` KV (RT gaz, LT fren, A iş, B korna, X kamera, Y dörtlü, Start mola, menüde DOM gezinme), YY (RT/A gaz, LT fren), Demir Kağnı (A zıpla, X/RT ateş, B/LT bomba) main'e kondu. Ötekilerde kendi kol kodu zaten vardı (✓ = `getGamepads` kodda; kapsamı ayrıca denenmedi). Denetim: sahte kol (`navigator.getGamepads` taklidi) ile Playwright. Denge uygulama, kol gerekmez.
- **Yel Kanadı** (29 Kas 2026): tuvalde Ayarlar ekranı (dil, ses, titreşim, bildirimler, Nasıl Oynanır, Puan ver, Arkadaşına öner, Bize yaz, Verilerimi sil), Nasıl Oynanır + Rehberi baştan göster, puan sorusu (10. ve 30. bölüm), başarıda Paylaş, dil saklanır, ses koruyucu + ekran uyanık (web/iOS/Android), `araclar/yayin-kontrol.sh`. G109 Ayarlar satırı ✓. Gizlilik politikası vitrine kondu (`emreanduv.github.io/yel-kanadi/gizlilik.html`). Bekleyen: G70 Tam Sürüm (README'de mağaza fiyatı 1,99 $ yazıyor; kural fiyat 0 + uygulama içi Tam Sürüm), G84 eşitleme, G42 görsel taban denetimi.
- **G112/G113** (1 Ara 2026): Demir Kağnı'da uygulandı (App Store sayfası 1.0.0 hazır, incelemeye gönderilmedi; Android AAB `builds` dalında). G113 düzeltmesi Tulpar ve Gökalp main'e kondu (öteki ürünler zaten `@color`).
- **Demir Kağnı 1923 bölüm** (1 Ara 2026, Emre: "1923 kuralını uygula, Metal Slug X'i örnek al"): 4 bölümlük seferler (yürüyüş, araç, gece/tipi, dev düşman), sefer başında Karagöz-Hacivat brifingi, 20 gerçek yer (Kapadokya, Van Gölü, Kastamonu Yolu, Ilgaz…), yeni dünyalar Kapadokya (balonlar, peri bacaları, Erciyes) ve Van Gölü (Süphan, ada, martılar), 1923. bölümde Ulu Demir Tepegöz. İlk sefer ücretsiz, gerisi Tam Sürüm (Tulpar düzeni). ⏳ Van Gölü Canavarı'nı Van seferlerine dev düşman olarak eklemek (evren kitabı 'yaşayan efsaneler' kapısı).
