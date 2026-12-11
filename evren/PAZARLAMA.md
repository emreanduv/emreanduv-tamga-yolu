# Mr. Anduv! Pazarlama Defteri

Evren kitabının (EVREN.md) ve Gelişim Defteri'nin (GELISIM.md) kardeşi. Evren kitabı **ne anlattığımızı**, Gelişim Defteri **nasıl yaptığımızı**, bu defter **nasıl gösterdiğimizi ve sattığımızı** tutar: panolar, mağaza sayfaları, çapraz tanıtım, sosyal medya ve ölçüm. Emre'nin sözü (14 Kasım 2026): "Reklam, satış, pazarlama da üretmek kadar önemli, belki de en önemlisi."

Hedef duygu: Tokyo caddesinde yürüyen biri vitrine bakıp durur, içeri girer. Her ürünün kendine ait bir yüzü vardır (renk, karakter, tek satırlık söz); hepsinin köşesinde aynı imza durur: **Bir Mr. Anduv! yapımıdır**. İmza bağırmaz, doğru anda görünür.

**Felsefe açık edilmez** (Emre, 14 Kas 2026): panolarda, mağaza sayfalarında ve tanıtımda 1923 ya da evrenin şiarı yazılmaz; bizden olan anlar. 1923 oyunların içinde (bölüm sayısı, kupa, final) yaşar, vitrinde değil.

## Nasıl kullanılır (her oturum)

1. **İşe başlarken:** Çalıştığın ürünün sütununa bak. `⏳` olanlar o üründe bekleyen pazarlama işleridir; yaptığın işle çakışmıyorsa sıraya al.
2. **Yeni bir pazarlama işi ya da dersi olduğunda:** Aşağıdaki listeye satır ekle (kimlik, ne, nerede doğdu, neden) ve matriste her ürün için durumunu yaz (`⏳` uyar, `—` uymaz).
3. **Bir ürüne uyguladığında:** Hücreyi `✓` yap, kısa notu (sürüm, dosya, mağaza) "Notlar"a ekle.
4. **Bilmiyorsan** `?` bırak; tahminle `✓` yazma.
5. Mağazaya, sosyal medyaya ya da bir hesaba giden son adım (yayımla, gönder, onayla) Emre'nindir; oturum her şeyi o adıma kadar hazırlar.
6. Gelişim Defteri ile ortak olan satırlar (ör. ASO = G07, puan = G03, paylaş = G04) iki defterde aynı tutulur.

**Telefondan bakış:** Emre'nin takip sayfası https://claude.ai/artifact/UGAwxWNPNhAJTTM5iNZmSj bu dosyadan üretilir (`evren/defter-sayfa/uret.py PAZARLAMA.md cikti.html sablon.html`, başlık "Pazarlama Defteri"). Defteri değiştiren oturum sayfayı da aynı URL'ye yeniden yayımlar.

İşaretler: `✓` uygulandı · `⏳` bekliyor (bu ürüne uyar) · `—` bu ürüne uymaz · `?` henüz taranmadı

## Ürünler

| Kısa | Ürün | Depo | Pano var mı |
|---|---|---|---|
| KM | Kaptan Mecit (Klasik + Modern + VR) | kaptan-mecit (main) | var (stadyum) |
| CBM | Champion Battle Manager | kaptan-mecit (champion-4 dalı) | var (stadyum) |
| MA | Malazgirt Akıncıları | malazgirt-akincilari | yok |
| KY | Kurt Yolu | kurt-yolu | yok |
| TY | Tamga Yolu | emreanduv-tamga-yolu | yok |
| TU | Tulpar | tulpar | var (tabela) |
| GÖ | Gökalp | emreanduv-gokalp | ? |
| LH | Legend Heads | legend-heads | var (saha arkası) |
| TO | Topçular | topcular | yok |
| HK | Hisar: Kara Gece | hisar-kara-gece | yok |
| KR | Kırmızı Yalı | kirmizi-yali | yok |
| NS | Nutuk Salonu | nutuk-akisi | yok |
| YR | Yaşam Rehberi | yasam-rehberi | var (saat modülü) |
| FV | Fırsat Vitrini | yasam-rehberi (firsat-akisi) | yok |
| YY | Yokuş Yolu | yokus-yolu | var (yol kenarı tabela) |
| KV | Kervan Yolu | kervan-yolu | var (yol kenarı tabela) |

## İşler

| Kimlik | Ne | Nerede doğdu | Neden |
|---|---|---|---|
| P01 | Pano metinleri tek kaynaktan (KM `km3/veri/takimlar.json` → `"panolar"`), 7 saniyede bir döner | KM · Kas 2026 | Marka tutarlılığı |
| P02 | Afiş pano: her oyunun renk dünyası + karakter simgesi + tek satırlık söz; köşede küçük "Mr. Anduv!" | Emre ile konuşma · 14 Kas 2026 | Liste gibi değil vitrin gibi dursun |
| P03 | LED davranışı: geçişte ışık süpürmesi, simgede hafif kıpırtı (azaltılmış hareket ayarına saygı) | 14 Kas 2026 | Göz çeksin |
| P04 | Dakikada bir "ortak an": bütün panolar 3 sn tek görüntü, "Bir Mr. Anduv! yapımıdır" | 14 Kas 2026 | İmza tekrarla değil, doğru anda |
| P05 | Sosyal medya panoları davetli afiş ("YouTube'da yapım günlükleri" gibi), kendi renginde | 14 Kas 2026 | Hesaplar da vitrinde |
| P06 | "Diğer oyunlarımız" vitrini (ana menü ve Ayarlar'da; karta dokununca mağaza sayfası, iPhone'da oyundan çıkmadan; maç/oyun sırasında hiçbir şey açılmaz). Tek dosya: `ortak/vitrin.js` (+ iOS "Vitrin" eklentisi, malazgirt `esitle_kur.py` bloğunda). Yeni ürün yayına girince `URUNLER`'e satır + `ortak/vitrin-ikon/` → `vitrin-yap.py` → `vitrin-yay.py` | 14 Kas 2026 · uygulandı 7 Ara 2026 | Her ürün ötekinin kapısı |
| P07 | Mağaza sayfası ASO: kısa/uzun açıklamanın ilk satırları aranan kelimeler; her sürümde yenilikler (= G07) | MA · Kas 2026 | Bulunmak |
| P08 | Mağaza görselleri tek dil: aynı çerçeve, afiş renkleri, ilk görselde oyunun sözü, son görselde imza | 14 Kas 2026 | Bir oyunu gören öbürünü tanısın |
| P09 | Tanıtım videosu 15–30 sn (App Store önizleme, Play tanıtım, sosyal medya kesiti) | 14 Kas 2026 | Mağazada en çok dönüştüren öğe |
| P10 | İngilizce mağaza sayfası (en-US, en-GB) | NS 1.2 · 12 Kas 2026 | Dünyaya açılmak |
| P11 | 1,99 $: ücretsiz indirme; ilk bölüm(ler) bedava, devamı uygulama içi Tam Sürüm 1,99 $, her mağazada (G70, 17 Kas 2026). YR, NS ve bu türden kamu yararı uygulamaları tamamen ücretsiz: amaç Mr. Anduv! markasının görünürlüğü; mağazada doğru | Emre | Kural |
| P12 | Uygulama içi puan, başarıdan sonra (= G03) | MA · Kas 2026 | Puan, mağazada sıralama |
| P13 | Paylaş mesajı mağaza bağlantılı (= G04) | MA · Kas 2026 | Ağızdan ağıza |
| P14 | Her sürümde sosyal medya paketi: yenilikler görseli + 15 sn video + iki dilde metin (hazırlanır, Emre paylaşır) | 14 Kas 2026 | Güncellemeyi duyurmak |
| P16 | Lansman akışı: akşam ön lansman ("belki yarın" görseli + 15–20 sn oyun içi video), ertesi sabah lansman (açılışı ve kapanışı "App Store'da" olan video + görsel); sıra LinkedIn → Instagram (Reels, gönderi, hikâye + bağlantı çıkartması) → X → TikTok → YouTube Shorts (@EmreAnduv, @MrAnduv); mağaza bağlantısı her metinde | KV · 27–28 Kas 2026 | Video görselden çok daha fazla erişiyor |
| P17 | Haftalık "Türk yapımı oyunlar ve uygulamalar" liste seti: App Store'daki güncel bütün yapımlar (yeni olan başta, YENİ rozetiyle), 12 kart 4:5 + 9:16 hikâye + X dörtlüsü + LinkedIn PDF; her pazartesi sabahı LinkedIn'den başlayarak. Üretici ve liste: `pazarlama/haftalik-turk-yapimi/` | Emre · 28 Kas 2026 | Bütün yapımları birlikte gösteren, iyi beğeni alan seri |
| P15 | Haftalık mağaza ölçümü: indirme, sayfa görüntüleme, dönüşüm, puan (App Store Connect ve Play raporlarından özet) | 14 Kas 2026 | Neyin işe yaradığını bilmek |

- 6 Aralık 2026 (KV): **Steam sayfası hazırlığı** `kervan-yolu/steam/` (STEAM.md + 9 kapsül, Mac `Belgeler/Sosyal-Tanitim/Kervan-Yolu/Steam-Gorselleri/`). Arka plan ChatGPT (markasız istem, lisans kaydında), yazı ve kesim Claude. Steam Direct ücreti, App ID, içerik anketi ve Coming Soon Emre'nin.

## Durum matrisi

| | KM | CBM | MA | KY | TY | TU | GÖ | LH | TO | HK | KR | NS | YR | FV | YY | KV |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| P01 tek kaynak pano | ✓ | ✓ | — | — | — | ✓ | ? | ✓ | — | — | — | — | ✓ | — | ✓ | ? |
| P02 afiş pano | ⏳ | ⏳ | — | — | — | ⏳ | ? | ✓ | — | — | — | — | ⏳ | — | ⏳ | ? |
| P03 LED davranışı | ⏳ | ⏳ | — | — | — | ⏳ | ? | ✓ | — | — | — | — | ⏳ | — | ? | ? |
| P04 ortak an | ⏳ | ⏳ | — | — | — | ⏳ | ? | ✓ | — | — | — | — | ⏳ | — | ? | ? |
| P05 sosyal medya afişi | ⏳ | ⏳ | — | — | — | ⏳ | ? | ✓ | — | — | — | — | ⏳ | — | ⏳ | ? |
| P06 diğer oyunlarımız | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ | ✓ | ✓ |
| P07 ASO | ⏳ | ? | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | ? |
| P08 mağaza görselleri tek dil | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ? | ? |
| P09 tanıtım videosu | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ |
| P10 İngilizce mağaza sayfası | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | ? | ? | ✓ | ? |
| P11 fiyat doğru | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ✓ | ✓ |
| P12 uygulama içi puan | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ? |
| P13 paylaş + mağaza bağlantısı | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ? |
| P14 sürüm paylaşım paketi | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ |
| P15 haftalık ölçüm | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ? |

## Notlar

- **14 Kas 2026, defter açıldı.** Pano dili (P02–P05) Emre ile konuşuldu: bir pano oyun, bir pano imza dönüşümlüsü fazla tekrar ve "kanal logosu" hissi verir; bunun yerine her oyunun kendi afişi, köşede küçük imza ve dakikada bir ortak an. İlk deneme Legend Heads'te (panolar saha arkasında, en görünür olduğu oyun), telefon ölçüsünde ekran görüntüsüyle Emre'ye gösterilip sonra KM, CBM, TU ve Saat Vitrini'ne yayılacak.
- **P02–P05 LH 1.4.2** (14 Kas): ilk afiş panolar Legend Heads'te (`www/index.html` → `AFISLER`, `simgeCiz`, `drawBoards`). Afiş bilgileri ortak kaynağa eklendi: kaptan-mecit `km3/veri/takimlar.json` → `"afisler"` (24 afiş: ad, iki dilde söz, iki zemin rengi, yazı, vurgu, simge). Simgeler düz geometrik işaretler (marka logosu değil). Ortak an dakikanın son 3 saniyesi, yazısı yalnız "Bir Mr. Anduv! yapımıdır" (1923 yok; Tulpar ve Tamga Yolu sözlerinden de çıkarıldı); azaltılmış hareket ayarında ışık ve kıpırtı yok. Sıradaki: KM, CBM, TU, Saat Vitrini aynı veriyi okuyacak.
- **P01** pano metinleri bugün: MR. ANDUV!, sosyal medya hesapları, oyun ve uygulama adları (FUTBOL/BORSA/FIRSAT/BİLGİ VİTRİNİ, NUTUK SALONU dahil). Afiş bilgileri (renk, simge, söz, mağaza bağlantısı) aynı kaynağa alan olarak eklenecek; eski alanlar korunur, panosu olan her oyun yeni alanları okur.
- **P12, P13** 14 Kas Gelişim Defteri taramasından (G03, G04) geldi.
- **P10** Nutuk Salonu İngilizce mağaza metinleri `store/magaza-metinleri.md`'de; öteki ürünlerde yenilikler iki dilde yazılıyor ama tam İngilizce sayfa taranmadı.
- **Bekleyen Emre adımları:** Nutuk Salonu Meta Horizon'da "Set up release" (onaylı, 5 Kas 2026). Tulpar ve Tamga Yolu App Store kayıtları, fiyat ve sözleşmeler (Japonya dönüşü).
- **19 Kas 2026, F3 çizimli afiş:** afiş bilgileri artık gerçekten kaptan-mecit `km3/veri/takimlar.json` → `"afisler"`'de (dal `cizim-pano`; 26 afiş, GÖKALP ve DEMİR KAĞNI yeni; Demir Kağnı sözü "Yük ağır, yol uzun" geçici, Emre değiştirebilir). Simge yerine her oyunun küçük çizimli sahnesi (`www/pano.js`, ortak). İlk uygulama Legend Heads `cizim-hd`.

- **YY (19 Kas 2026):** Yokuş Yolu mağaza sayfası TR/EN hazır (ASO ilk satırlar: tepe tırmanma + 1923 bölüm + Kapadokya–Altay), App Store ekran görüntüleri iPhone 6.9" ve iPad 13" iki dilde; uygulama ücretsiz, Tam Sürüm 1,99 $. Yol kenarı tabelaları ortak pano setinden. Bekleyen: tanıtım videosu, afiş pano, sürüm paylaşım paketi (LinkedIn önce).

- **21 Kas 2026, ad değişikliği ve marka dersi:** Tulpar oyununun mağaza adı **Karagöz ile Hacivat: Gök Yolu** oldu (EN: Karagoz & Hacivat: Sky Road; ana ekran: Karagöz Hacivat), çünkü "tulpar" oyun yazılımı sınıfında (Nice 09) Fokus Bilgisayar'a tescilli. Ders: her yeni ürün adı mağazaya çıkmadan TÜRKPATENT marka araştırmasında 09, 28 ve 41. sınıflarda aranır. ⏳ Ortak pano/afiş listesindeki "TULPAR" kaydı (kaptan-mecit `km3/veri/takimlar.json` → `panolar`, `afisler`) "KARAGÖZ İLE HACİVAT" olarak güncellenip bütün repolara yayılacak; Tulpar reposunda yapıldı ✓.
- **P14 (24 Kas 2026):** Kaptan Mecit 1.7.7 için görsel paketi (8 görsel 1080×1350, LinkedIn PDF, TR metinler) hazırlandı; Emre LinkedIn, Instagram, TikTok, X, YouTube @EmreAnduv ve @MrAnduv'da paylaştı. Video ve İngilizce metin yok, P14 hücresi bu yüzden ⏳ kaldı. Mac dosya seçicisi çoklu seçimde sırayı karıştırıyor: ilk görsele tıkla, gerisini Cmd ile sırayla seç. Üreteç: `tanitim/gen_km.py`; güncel ekranlar KM3 web derlemesinden Playwright ile (`?dil=tr`, SwiftShader).
- **P14 (25 Kas 2026):** Nutuk Salonu 1.2.3 için görsel paketi hazırlandı (6 görsel, LinkedIn PDF, TR metinler; `tanitim/gen_ns.py`). Emre LinkedIn, Instagram, TikTok, X ve YouTube'da paylaştı; vitrin ve profil güncellendi. Kurt Yolu paketi (`tanitim/gen_ky.py`, Mac'te `Sosyal-Tanitim/Kurt-Yolu`) hazır, paylaşılmayı bekliyor. Görsel sırası: Instagram, TikTok ve YouTube Cmd ile tek tek seçimde de ters sırayla alıyor (ilk görsel yerinde kalıyor), sonradan sürükleyerek düzeltmek gerekiyor; X seçim sırasını koruyor.
- **KV (27–28 Kas 2026), Kervan Yolu lansmanı:** 27 Kas akşamı ön lansman: "Belki yarın, belki yarından da yakın" görseli (4:5 + 9:16) ve 18 sn oyun içi video (oyun kare kare çekildi: köyde kanat, limanda vinç, hemzemin geçitte tren, karlı Sivas; müzik Bu Yollar Bizim) Instagram, LinkedIn, X, TikTok ve iki YouTube kanalında. Gece içinde Reels 1.000'i, @EmreAnduv Shorts'u 1,3 bini geçti (ortalama izlenme %53); görsel gönderiler çok geride kaldı. 28 Kas 09:00 lansman: aynı video, açılışı "Yola çıktık! Kervan Yolu App Store'da", kapanışı "Şimdi App Store'da · Ücretsiz indir"; mağaza bağlantısı her metinde. **Ders:** lansmanı videoyla aç; dünkü videoyu yeniden kullanırken ilk kareyi değiştir. Instagram'da bağlantı webden profil alanına girilemiyor, telefondan. Malzemeler: kervan-yolu `/tmp` değil, Emre'nin Mac'inde Müzik/Kervan Yolu Lansman; çekim yöntemi: requestAnimationFrame elle sürülür, kare oyun tuvalinden aynı adımda okunur (foto kamerası tırı izler).
- 29 Kasım 2026 (KV): "Yeni haritalar, gerçek rotalar · pek yakında" klibi (2:49, Dön Hele, sürüş kaydı ritme göre kesildi; X için 2:16 kesit). Sıra Emre isteğiyle Instagram → TikTok → LinkedIn → X → YouTube ×2; altısı paylaşıldı. Ders: kayıtta hız uyarısı sürekli yanıyorsa uyarı bandını dışarıda bırakan yakın çekim kullan; sonraki çekimler sınıra uyarak ve farklı yerlerde yapılsın.
- **1 Ara 2026, Demir Kağnı mağaza sayfası:** TR/EN ASO metinleri (`store/dk/metin.json`: alt başlık "Yandan kaydırmalı savaş oyunu" / "Run and gun war cart action"), 6'şar iPhone + iPad görseli (`store/dk/ekran/`), vitrin `emreanduv.github.io/demir-kagni/` (web sürümü, gizlilik, destek) ve vitrin altbilgisine bağlantı hazır. ⏳ Onay gelince P16 lansman akışı (LinkedIn önce), ⏳ Google Play mağaza girişi (görseller aynı setten), ⏳ P02 afiş panosunda Demir Kağnı sözü Emre'nin.
- 1 Aralık 2026 (KV): 1.1.8 "Gerçek haritalar" Reels (48 sn, Bu Yollar Bizim; 8 bölge, her bölgede gerçek rotanın OSM çizimi, km ve rakım; oyun içinden sanal zamanla çekildi: kervan-yolu araclar/reels-cek.py). Sıra LinkedIn → Instagram → TikTok → X → YouTube ×2. Ders: ilk karede başlık olsun, önizleme ilk kareyi alıyor.
- 3-4 Aralık 2026 (KV): 1.2.0 "Acil görevler" Reels (62 sn, Çöz Düğümü 2:59'dan; 5 acil görev aracı, su topu, siren, sürüş yardımcıları, cami ve Türk bayrağı, akaryakıt/lokanta/muayene, kısa sefer ekranı). Oyun içinden sanal zamanla çekildi: kervan-yolu `pazarlama/reels-120/`, `araclar/reels-cek.py` (acil, yakın nesne, yangın modları). Sıra LinkedIn → Instagram → TikTok → X → YouTube @MrAnduv → @EmreAnduv; hepsini Emre yayınladı.
- 4 Aralık 2026 (KV): 1.2.2 "Yol kenarı hayatı" Reels (60 sn, Taştan Yollar finali; köy, kanun ölçülü Türk bayrağı, günün pankartı, dükkân tabelaları, kahvehane önünde tavla, çay ocağı, Hatay nar / Karadeniz fındık / Ege incir tezgâhları, satılık odun, duvar yazısı). Kervan-yolu `pazarlama/reels-122/`. Sıra LinkedIn → Instagram → TikTok → X → YouTube @EmreAnduv → @MrAnduv; hepsini Emre yayınladı. Ders: LinkedIn'de video yüklenmeden pencere kapanınca gönderi düşmüyor; yayından sonra faaliyet sayfasından denetlenir.
- 5 Aralık 2026 (KV, ortak): **Gerçek görüntü arşivi** Emre'nin Mac'inde `Belgeler/Sosyal-Tanitim/Gercek-Goruntuler/`: İstanbul Boğazı'ndan geçen kanat gemisi (geniş: Galata Kulesi ve Süleymaniye silueti önünde, 19 sn; yakın: güvertede çelik çerçevelere istiflenmiş kanatlar ve gemi vinçleri, 38 sn; aslı 4K 60 kare, kopyalar 1080×1920 30 kare) + Galata fotoğrafı. Emre çekti, kullanım hakkı bizde. 5 Aralık ikinci paket aynı klasörde (6 video + 14 fotoğraf, adları içeriği söylüyor): ikinci kanat gemisi Süleymaniye önünde, dev vinç gemisi ve römorkörler, bitmemiş yolcu gemisi gövdesi, denizaltı ve fırkateyn, dev Türk bayraklı yelkenli, Dolmabahçe Sarayı, gece ışıkları, yağmurlu sahil; fikirler evren kitabı 4c "Boğaz'ın gerçek görüntüleri". Kullanırken: arkadaki yolcu gemisinin ve kanat gemisinin adı okunuyorsa kırpılır ya da bulanıklaştırılır (HUKUK.md marka kuralı); kanatların kime ya da hangi projeye ait olduğu yazılmaz. App Store önizleme videosuna konmaz (Apple yalnız uygulama içi görüntü kabul eder); Reels, kapak, evren içeriği için serbest. Öneriler: "Gerçekte / Oyunda" Reels'i (Boğaz'daki gemi → Kervan Yolu limanında gemiden kanat tahliyesi), Kervan Yolu liman gemisini gerçeğe benzetme (bugün konteyner gemisi; gerçekte güverte vinçli genel yük gemisi, kanatlar güvertede çerçevelerde).
- 5 Aralık 2026 (KV): **"Yakında" Reels** (60 sn, Dön Bana Ey Rüzgar; 16. ölçüden, 103 bpm). Önceki Reels 2 bin izlenmeyi geçip takipçi getirince Emre'nin isteği: yeni işleri "coming soon" olarak sergile. Her kartta yeşil YAKINDA etiketi (yayındaki sürüm 1.2.2; 1.3.0 incelemede, 1.3.1 TestFlight'ta), kapanışta "Şimdi App Store'da · İlk 3 sefer ücretsiz". Sahneler: limanda vinç kanadı gemiden alıyor, güvertede kanatlar, Ankara–İstanbul Otoyolu ve Çerkeş sırtı, paletli vinç kanadı göbeğe takıyor, üç türbinlik santral, yol kenarı (çay bahçesi, lastikçi, simitçi, üniversite), gece pencere ışıkları, yağmur, tepe lambaları. Altı kanalda yayınlandı (LinkedIn etkinlik sayfasında doğrulandı). Yeni araç: kervan-yolu `araclar/reels-sahne.py` (sürüş dışı sinematik sahneler: tahliye, montaj, santral, gemi; `hiz` ile ağır çekim); `reels-cek.py`'ye `k:<TÜR>` yol kenarı işletmesi, `yagmur`, `trafik`. Ders: sahne çekiminde kamera tır yakınında değilse arazi karoları yüklenmez (tırı sahneye taşı); montajda kule durumunu doğrudan `SANTIYE.KULE()` ile kur. Dosyalar: kervan-yolu `pazarlama/reels-130/`, Mac `Sosyal-Tanitim/Kervan-Yolu/reels/`.
- 6 Aralık 2026 (Tulpar / Karagöz ile Hacivat: Gök Yolu): **1.1.2 tanıtım Reels** (59 sn, Vur Sazın Teline). Yayındaki sürümde olan her şey: Karagöz (hızlı koşar) ve Hacivat (yüksek zıplar), Tulpar'la süzülme, Van Gölü, Karadeniz yaylası, Isık Göl, yıldızlı gece, mağara, bulut yolları, Yelbegen'in kalesi, dünya haritası, dik ekranda klasik kumanda; kapanış "App Store'da · Dünya 1 ücretsiz". Oyun içinden sanal zamanla çekildi: tulpar `araclar/reels-cek.py` (oyun IIFE içinde olduğu için sürücü bot klavye kaynağını sürer; başlangıç yeri `HIZLI=1` ile ölüm sayacına bakılarak seçildi), yatay oyun bulanık arka planın ortasında, kartlar oyunun yazı tipleriyle (Bungee'de büyük İ için `lang=tr` + CSS uppercase). Altı kanalda yayınlandı: LinkedIn → Instagram → TikTok → X → YouTube @EmreAnduv → @MrAnduv; hepsini Emre yayınladı. Ders: TikTok açıklamasında yapıştırma ilk satırı düşürüyor, ilk satır klavyeyle yazılınca tutuyor. Dosyalar: tulpar `pazarlama/reels-112/`, Mac `Sosyal-Tanitim/`.
- 11 Aralık 2026 (Malazgirt Akıncıları): **2.3.0 tanıtım Reels** (52 sn, 1080×1920), altı kanalda (LinkedIn → Instagram → TikTok → X → YouTube @MrAnduv → @EmreAnduv); son tıklamalar Emre'nin. Kanca: bölüm numaraları tarihin kendisi (Bölüm 1071 Malazgirt, 1453 İstanbul'un Fethi, 1923 büyük final). Sahneler: kapı seçimi, 2.3'ün akıncı kolu ve hilali (İmparator Muhafızı'nı saran hilal, sonra kale kapısı), dörtnala atlar, Sipahi Gözü, gece/hava, oyunun kendi "1923!" zafer ekranı; bitiş kartı "App Store · Google Play · Meta Quest · İlk 100 bölüm ücretsiz". Üç mağazada da 2.3.0 yayında olduğu doğrulanarak paylaşıldı. **Ses yalnız oyunun kendisi:** çekimde oyunun çaldığı her ses kare numarasıyla kaydedilir (`araclar/reels-cek.py` ses günlüğü), `pazarlama/reels-221/ses.py` savaş havası + kayıtları aynı karelere koyar. **Dersler:** (1) "Yıkılmaz Bu Kale" bir futbol kulübü marşı havasında; Emre çıkarttı, oyun tanıtımlarında kullanılmaz, Malazgirt tanıtımlarında yalnız oyunun kendi sesi. (2) Reels için oyun kare kare oynatılırken 2.2.1'de 696 bölümün açılmadığı bulundu (KERVAN_AT silinmişti) → 2.2.2 ve yayın kontrolüne `bolum-denetimi.py`; tanıtım çekimi aynı zamanda bir oyun testi. (3) LinkedIn ve Instagram sayfaları dışarıdan dosya çekmeyi engelliyor (CSP); videoyu Emre seçer, gerisi Claude. (4) TikTok taslak kutusunda yapıştırma imleci başa atıyor; metin klavyeyle yazılır, silmek için alt+Delete. Dosyalar: malazgirt-akincilari `pazarlama/reels-221/`, Mac `Sosyal-Tanitim/Malazgirt/reels/`.
- **7 Aralık 2026, Pinterest kuruldu:** pinterest.com/emreanduv işletme hesabına geçirildi (İçerik üretici, hedef marka bilinirliği, odak Tasarım ve sanat). Görünen ad "Mr. Anduv!", açıklama "Oyunlar, uygulamalar ve müzik. Games, apps and music.", web emreanduv.github.io. Beş gizli pano açıldı: Oyunlarımız, Türkiye'nin Güzellikleri, Uygulamalar, Atölye, Mr. Anduv! FM (eski "Mr. Anduv!" panosu duruyor). Aynı akşam: eski boş "Mr. Anduv!" panosu Emre'nin isteğiyle silindi (içinde 0 görüntülemeli tek DistroKid pini vardı; 7 gün geri yüklenebilir), profil resmi "Mr. Anduv!" yazılı rozet oldu, 10 pin gizli panolara kondu (1000×1500, App Store bağlantılı, TR+EN açıklama): Oyunlarımız 6 (Kervan Yolu, Gök Yolu, Tamga Yolu, Kurt Yolu, Malazgirt, Kaptan Mecit), Türkiye'nin Güzellikleri 2 (Yokuş Yolu Kapadokya ve Van Gölü), Uygulamalar 2 (Yaşam Rehberi, Nutuk Salonu). Üreteç ve görseller: `pazarlama/pinterest/` (görseller vitrin `img/` ekranlarından). Oyunlarımız, Türkiye'nin Güzellikleri ve Uygulamalar aynı akşam herkese açıldı (açıklamalarıyla). **Emre'nin kuralı (7 Ara 2026): Pinterest'i baştan sona Claude yürütür, Emre'ye sorulmaz; yeni pin, pano ve yayın Claude'un.** ⏳ Atölye ve Mr. Anduv! FM panolarına malzeme, ⏳ Emre isterse profil resmini kendi portresiyle değiştirmek. Kural: Pinterest'teki başkasının görseli yalnız esin, hiçbir yere girmez (EVREN.md §9).
- **P05/P09/P14 hammadde, KM ve CBM** (10 Ara 2026): Dell Blender hattından stadyum ve maç anı görselleri (menü geniş, köşe, kale arkası, TV açısı, şut arkadan; 1920 px) Dell'de `Masaüstü\MrAnduv-Studio\renders\` altında. LinkedIn öncelikli sosyal paket metinleri bu görsellerle hazırlanır; paylaşım Emre'nin.
