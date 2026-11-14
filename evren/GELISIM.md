# Mr. Anduv! Gelişim Defteri

Evren kitabının (EVREN.md) kardeşi. Evren kitabı **ne anlattığımızı**, bu defter **nasıl yaptığımızı** tutar: her iyileştirme, ders ve ortak özellik bir satırdır; her ürün için durumu bellidir. Amaç: bir oyunda yapılan iyileştirme o oyunda kalıp unutulmasın, gerekli olan her ürüne derç edilsin (Emre'nin kuralı, 14 Kasım 2026).

## Nasıl kullanılır (her oturum)

1. **İşe başlarken:** Çalıştığın ürünün sütununa bak. `⏳` olanlar o üründe bekleyen işlerdir; yaptığın işle çakışmıyorsa sıraya al.
2. **Yeni bir iyileştirme yaptığında:** Aşağıdaki listeye bir satır ekle (kimlik, ne, nerede doğdu, neden). Matriste her ürün için durumunu yaz: başka ürüne uymuyorsa `—`, uyuyorsa `⏳`.
3. **Bir ürüne uyguladığında:** O hücreyi `✓` yap ve kısa notu (sürüm, dosya) "Notlar"a ekle.
4. **Bilmiyorsan** `?` bırak; tahminle `✓` yazma. Bir ürünü tararken `?`'leri gerçek duruma çevir.
5. Emre'nin geri bildirimi, test ekibinin önerisi ve yayında çıkan her ders buraya girer. Ürünün kendi CLAUDE.md'sindeki ayrıntılı tarif orada kalır; burada yalnız satır ve durum.

**Telefondan bakış:** Emre'nin takip sayfası https://claude.ai/artifact/BjFjVbyrGYPpULswECaQmx bu dosyadan üretilir (`evren/defter-sayfa/uret.py GELISIM.md cikti.html sablon.html`). Defteri değiştiren oturum sayfayı da aynı URL'ye yeniden yayımlar (Artifact `url` ile).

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

## Durum matrisi

| | KM | CBM | MA | KY | TY | TU | GÖ | LH | TO | HK | KR | NS | YR |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G01 rehber | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G02 nasıl oynanır | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G03 puan | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G04 paylaş | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G05 bize yaz | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G06 verilerimi sil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G07 ASO | ⏳ | ? | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? |
| G08 dil sorusu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ |
| G09 sade varsayılanlar | ✓ | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? |
| G10 yayın öncesi kontrol | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ |
| G11 Türkçe yazı / iOS işaret | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ |
| G12 ortak panolar | ✓ | ✓ | — | — | — | — | ? | — | — | — | — | — | — |
| G13 tek ad | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| G14 telefon ölçüsünde deneme | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ |
| G15 parmakla kaydırma / ana eylem görünür | ✓ | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? | ? |
| G16 Godot yedek yazı | ✓ | ✓ | — | — | — | ? | ? | — | ? | ? | ? | — | — |
| G17 düzenleme + paket | ✓ | ⏳ | — | — | — | — | — | — | — | — | — | — | — |
| G18 haftalık kadro | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — |
| G19 hareket yumuşatma / eğim | ✓ | ✓ | — | ? | ? | ? | ? | ? | — | ? | — | — | — |
| G20 titreşim / vuruş ağırlığı | ✓ | — | ? | ? | ? | ? | ? | ? | ? | ? | — | — | — |
| G21 klasik kumanda | — | — | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — |
| G22 gece/gündüz | ✓ | ⏳ | — | — | — | — | — | — | — | — | — | — | — |
| G23 yüz ve saç | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — |
| G24 ortak karakter görünüşü | ? | ? | — | ? | ? | ✓ | ⏳ | ✓ | — | ✓ | ? | — | — |
| G25 İngilizce içerik | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ |
| G26 Apple yeni uç noktalar | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — |

## Notlar

- **KM** G15: `km3/ana.gd` `_kaydirma_girdi`, `_menu_kolon` (1.7.2). G16: `km3/yazi/simge.ttf`. G17: `km3/motor/duzen.gd`, Klasik `kmd*`. G18: `.github/workflows/km-kadro.yml`, emreanduv.github.io `km3-web.yml`. G07: mağaza metinleri 28 lige göre yazıldı (`store/magaza-metinleri.md`), mağazaya konması Emre'nin onayında.
- **CBM** G16, G19, G23: Modern maç görünümü KM3 web derlemesi olduğu için bir sonraki CBM derlemesiyle gelir (✓ kodda, mağazada sonraki sürüm). G17: CBM'in kendi editörü ve veri paketleri var; KM paketiyle (`KMPAKET1`) ortak biçim bekliyor. G22: izleme ekranında maç saati seçimi bekliyor.
- **KY, TY** G11: yayın öncesi kontrolde `turkce-yazi-kontrol.py` çağrısı görünmüyor (14 Kas taraması); eklenmeli.
- **G21** listesi CLAUDE.md'deki "Klasik kumandalı oyunlar listesi"nden alındı (Gökalp 13 Kas'ta eklendi).
- **14 Kas taraması** (TU, LH, TO, HK, KR, NS, YR, KY, TY): G01–G06, G08, G10, G11 kodda arandı ve dolduruldu. GÖ deposu bu oturumda yoktu, `?` kaldı.
- **G11** 14 Kas: `araclar/turkce-yazi-kontrol.py` (HTML varlığı `&#xFE0E;` da kabul edilir) KY, TY, LH, TO, HK, KR'ye kondu ve yayın öncesi kontrolden çağrılıyor. KY 1.4.1, LH 1.4.1, HK 1.3.2'de iPhone ok işaretleri düzeltildi.
- **YR** G08/G10/G11: Yaşam Rehberi'nde ilk ekranda dil sorusu ve yayın öncesi kontrol yok. İngilizcesi için kamu malı bir İngilizce meal seçilmeli; Emre'ye sorulacak.
- **G24** HK 1.3.2: Yelbegen iki başlıydı, yedi başlı yapıldı. GÖ'de güncellenmeli (evren kitabı 4c).
- **G25** NS 1.2: Tam Metin 1929 İngilizce baskısı (Leipzig), 398 kısımla hizalı; Salon ve VR dahil.
- **G26** KM `araclar/asc_iap.py` v2 yerelleştirmelere geçti (şema 4.6'dan doğrulandı; yalnız yeni ürün kurulurken çalışır, canlı denenmedi). legend-heads `asc-ad-degistir.yml` (mağaza adı) ve `asc-sema.yml` (uç nokta arama).
