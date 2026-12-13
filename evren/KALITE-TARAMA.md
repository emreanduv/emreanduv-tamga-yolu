# Mr. Anduv! Haftalık Kalite Taraması

Her pazar akşamı bütün oyun ve uygulamalar taranır: CLAUDE.md'deki zorunlu standartlar ve kalite eksikleri kodda aranır, en çok değer katacak 3-5 iş yapılır, kalanlar buraya yazılır. Gelişim Defteri (`GELISIM.md`) satır ve ürün durumlarını tutar; bu dosya haftanın fotoğrafıdır.

**Fiyat kuralı (Emre, 30 Kasım 2026):** Yaşam Rehberi ve Nutuk Salonu dışındaki bütün oyun ve uygulamalar her mağazada 1,99 $'a satılır: ücretsiz indirme, ilk bölüm oynanır, devamı oyun içinde tek seferlik 1,99 $ Tam Sürüm. Yaşam Rehberi ve Nutuk Salonu tamamen ücretsiz. Repoların public olması fiyatı değiştirmez. Raporda "fiyat 0" denmez; bu sözlerle yazılır.

İşaretler: `✓` var · `⏳` eksik (bu ürüne uyar) · `—` uymaz · `?` bakılmadı / emin değilim

Kısaltmalar: MA Malazgirt Akıncıları · KV Kervan Yolu · KM Kaptan Mecit (+ CBM champion-4 dalı) · TY Tamga Yolu · TU Tulpar · KY Kurt Yolu · LH Legend Heads · TO Topçular · HK Hisar Kara Gece · KR Kırmızı Yalı · GÖ Gökalp · DK Demir Kağnı · YY Yokuş Yolu · YK Yel Kanadı · DE Denge · YR Yaşam Rehberi · NS Nutuk Salonu

---

## 13 Aralık 2026

**Yöntem:** 17 ürünün `main`'i güncellenip kodda tarandı (geçen haftadan beri her repoya 11–59 commit gelmiş; KV, KM, MA, TY en hareketlileri). Değişen 5 ürün (DK, LH, GÖ, TU, KR) ve Yokuş Yolu başsız Chromium'da 390×844 ve 844×390'da açıldı: sayfa hatası yok, yatay taşma yok, eklenen ses dosyalarının hepsi `OrnekSes.durum()` ile yüklendi (DK'de çalındığı da görüldü). `tanimsiz-denetimi.sh` hepsinde 0, Türkçe yazı denetimi GÖ/TU'da geçti. **Yeni kural uygulandı (ChatGPT + Claude ortak çalışma, G140):** kod `main`'e doğrudan gitmedi; her ürün `claude/haftalik-kalite-13-aralik` dalında, PR açık, birleştirme Emre'nin onayıyla. Bu yüzden `yayin-kontrol.sh` dallarda yalnız "main değil" maddesinde duruyor (beklenen). Kervan Yolu'na bu hafta dokunulmadı (başka oturumlar yoğun çalışıyor). Yeni repo yok. Yeni claude.ai yeteneği yok (geçen haftaki gamedev/godot/unity/unreal seti; bu haftaki ses işi `audio-design` ilkeleriyle: seri atış ve sık sekme sentezde bırakıldı, gerçek kayıt `ara` ile seyreltildi).

### Bulgu tablosu (tarama sonrası; ᵖ = bu hafta PR'da, Emre birleştirince geçerli)

| | MA | KV | KM | TY | TU | KY | LH | TO | HK | KR | GÖ | DK | YY | YK | DE | YR | NS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Açılışta dil · Rehber · Puan · Paylaş · Bize yaz · Verilerimi sil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 1,99 $ Tam Sürüm (ücretsiz indir, oyun içinde satın al) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓ | ✓ | ✓² | ✓ | — | — |
| Ses koruyucu · Ekran uyanık · Mola · Türkçe yazı · yayin-kontrol.sh · imza | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Kayıt eşitleme (esitle.js) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ✓ | ✓ |
| Oyunun dünyasından bildirim / hatırlatma | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓³ | ✓³ | ? |
| WASD + oklar · oyun kolu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — |
| iPhone'da titreşim (titresim.js / haptics) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Yardım → Lisanslar ve kaynaklar (HUKUK) | ✓ | ✓ | ✓ | ✓ | ✓ᵖ | ✓ | ✓ᵖ | ✓ | ✓ | ✓ᵖ | ✓ᵖ | ✓ᵖ | ✓ | ✓ | ? | ? | ? |
| Gerçek ses efekti / müzik (CC0, G120) | ✓ | ✓ | ? | — | ✓ᵖ | ✓ | ✓ᵖ | ✓ | ✓ | —⁴ | ✓ᵖ | ✓ᵖ | ✓ | ✓ | — | — | — |
| Tema: Sistem / Aydınlık / Koyu (G125) | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ |
| Game Center / Play Games | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | — | — | — |

¹ Geçen hafta eksikti, bu hafta başka oturumlarda `ortak/tam-surum.js` ile kurulmuş (kodda doğrulandı). ² Yel Kanadı'nda Android satın alma eklentisi hâlâ yok (`package.json`'da `@capgo/native-purchases` yok). ³ Ortak çekirdek yerine kendi hatırlatıcısı. ⁴ Kırmızı Yalı'nın bütün sesleri bilerek oyunun içinde üretiliyor (gizem havası, tek parça ses motoru); kayıt eklenmedi, lisans bölümü buna göre yazıldı. Tema satırı oyun kodunda `prefers-color-scheme` aranarak dolduruldu: hiçbir üründe yok (yalnız gizlilik sayfalarında var).

### Bu hafta yapılanlar (hepsi `claude/haftalik-kalite-13-aralik` dalında, PR #1)

- **HUKUK açığı kapandı: Yardım'da "Lisanslar ve kaynaklar" 5 oyunda yoktu** (DK, LH, GÖ, TU, KR). TR + EN eklendi: çizim/müzik/hikâye Mr. Anduv!, ses kayıtları OpenGameArt CC0 (artisticdude, rubberduck), yazı tipleri (Rubik, Bungee, Baloo 2, Pixelify Sans, VT323; OFL), Capacitor (MIT).
- **Demir Kağnı (G120):** pompalı, kağnı topu, patlama (altta hafif bas), bıçak/fırlatma savuruşu, vuruş, düşman düşüşü, akçe, esir kurtarma, düğme gerçek CC0 kayıt (19 dosya, 148 KB). Tabanca ve makineli tüfek seri atış olduğu için çip sesinde kaldı (makineli tüfek etkisi olmasın).
- **Legend Heads (G120):** şut (gerçek vuruş + hafif bas), kafa vuruşu (aynı kayıt, ince ve hafif), güçlendirme toplama, yıldırım çarpması, düğme. Düdük, gol fanfarı, sekme sentezde.
- **Gökalp (G120):** kılıç savuruşu, vuruş, akçe gerçek kayıt; çip müziği ve zıplama kimlik olarak kaldı.
- **Tulpar (G120):** akçe, düşmana basma, blok kırma (tahta), tın sesi gerçek kayıt; çip müziği ve zıplama kaldı.
- Gelişim Defteri G120 satırına not düşüldü (birleşince hücreler ✓ olacak).

### Kalanlar (önem sırasıyla)

1. **Bu haftanın 5 PR'ı** Emre'nin onayıyla birleşmeli; birleşmeden derlemeye girmez.
2. **Tema seçeneği (G125, test ekibi raporu)** 17 ürünün hiçbirinde yok; Dönen Sofra örneği var. Gelecek haftanın ortak işi.
3. **Kayıt eşitleme** YY, YK, DE'de yok (G84); önce App ID'de iCloud yeteneği.
4. **Game Center / Google Play Games** hiçbir üründe yok (Emre'nin kapısı açılınca kod).
5. Yel Kanadı Android satın alma eklentisi; Nutuk Salonu hatırlatıcısı ve DE/YR/NS'de lisans bölümü bakılmadı (?).
6. Yokuş Yolu: dil ekranı dikeyde ve yatayda taşmıyor; ana menüye bu hafta bakılmadı.

### Emre'ye soru

- Yok.

---

## 6 Aralık 2026

**Yöntem:** 17 ürünün main dalı güncellenip kodda tarandı (`www/`, Vite ürünlerinde `src/` + `public/`). Değişen 6 ürün (MA, KY, TO, HK, DE, YK) başsız Chromium'da 390×844 ve 844×390'da açıldı: sayfa hatası yok; ses dosyalarının yüklendiği ve çaldığı `OrnekSes.durum()` ile denendi, Malazgirt'te menü → savaş müzik geçişi doğrulandı. Değişen ürünlerin hepsinde `yayin-kontrol.sh` (o ürünün sürümüyle) geçti. Kervan Yolu'na bu hafta dokunulmadı. Yeni repo yok (kapsamdaki 20 repo). **Yeni claude.ai yetenekleri:** geçen haftadan beri `gamedev` eklentisi (motor yönlendirici, game-feel, audio-design, game-ui-ux, create-game-assets, steam-publish, itch-publish, game-docs…), `godot`, `unity`, `unreal` ve `unreal-engine-skills` eklentileri, `frontend-design` geldi; G117–G119 bunlarla yapıldı, bu haftaki ses işi `audio-design` ilkeleriyle (perde ve kayıt çeşitlemesi, ses sınırı, müziğin ayrı kanalı).

**Büyük gelişme:** bu oturumun ağı OpenGameArt.org'a açıldı (kenney.nl hâlâ kapalı). Geçen haftanın 1 numaralı eksiği "gerçek ses efektleri ve müzik" artık yapılabiliyor.

### Bulgu tablosu (tarama sonrası, bu haftanın düzeltmeleri dahil)

| | MA | KV | KM | TY | TU | KY | LH | TO | HK | KR | GÖ | DK | YY | YK | DE | YR | NS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Açılışta dil · Rehber · Puan · Paylaş · Bize yaz · Verilerimi sil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 1,99 $ Tam Sürüm (ücretsiz indir, oyun içinde satın al) | ✓ | ✓ | ✓³ | ✓ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ✓ | ✓⁴ | ✓ | — | — |
| Ses koruyucu · Ekran uyanık · Türkçe yazı · yayin-kontrol.sh · imza | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Kayıt eşitleme (esitle.js) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ✓ | ✓ |
| Oyunun dünyasından bildirim / işe yarar hatırlatma | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓⁵ | ✓⁵ | ? |
| Gizlilik politikası (vitrinde, güncel) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓¹ | ✓ | ✓ |
| WASD + oklar · oyun kolu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — |
| iPhone'da titreşim (titresim.js) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Vuruş/çarpışma anında titreşim | ✓ | ? | ? | ✓¹ | ✓¹ | ✓ | ✓ | ✓¹ | ✓¹ | — | ✓¹ | ✓ | ? | ? | — | — | — |
| Gerçek ses efekti / müzik (CC0, G120) | ✓¹ | ✓ | ? | —² | ⏳ | ✓¹ | ⏳ | ✓¹ | ✓¹ | ⏳ | ⏳ | ⏳ | ✓ | ⏳ | — | — | — |
| Game Center / Play Games | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | — | — | — |

¹ Bu hafta yapıldı. ² Tamga Yolu bilerek çip sesli (piksel oyun, ezgiler oyun için yazıldı); müziği kimliğidir, dokunulmadı. İleride yalnız savaş vuruşuna gerçek kayıt düşünülebilir. ³ Kaptan Mecit 3 (Godot, Quest/VR) gizlilik politikası "uygulama içi satın alma yoktur" diyor; KM3/VR kolunda Tam Sürüm yok (G70 ⏳). ⁴ Yel Kanadı'nda Tam Sürüm iOS'ta yerel StoreKit 2 ile var; **Android'de satın alma eklentisi yok** (package.json'da `@capgo/native-purchases` yok): Play'e çıkarsa 11. bölümden sonrası açılamaz. ⁵ Denge ve Yaşam Rehberi'nde ortak çekirdek yerine kendi hatırlatıcıları var (su/motivasyon, saat/tesbih); kuralın uygulama karşılığı bu.

### Bu hafta yapılanlar

- **Ortak ses kitaplığı + `ornek-ses.js` (G120):** OpenGameArt'tan yalnız CC0 paketler (artisticdude "RPG Sound Pack", rubberduck "100 CC0 SFX", Dizzy Crow "Desert calmness and fighting" müziği), ses düzeyi eşitlenip iPhone'da çalan .m4a'ya çevrildi: 28 efekt + 2 müzik döngüsü, 1,2 MB. Çekirdek oyunun kendi AudioContext'iyle çalar, her çalışta perde ±%6 ve kayıt sırayla değişir (makineli tüfek etkisi yok), aynı anda en çok 14 ses; dosya yüklenmezse oyunun eski sentezi yedek çalar. Kaynak: `ortak/ornek-ses.js`, `ortak/sesler/LISANSLAR-SES.md`.
- **Malazgirt Akıncıları:** menüde çöl havası, savaşta orkestral savaş havası (mehter davulu yedek olarak kaldı, fanfar ve hüzünlü boru sentezde), kılıç çarpışması, kalkan/tahta kırılması, çarpma, düşen kaya, akçe, silah kuşanma ve düğme gerçek kayıt. Yardım ekranına Lisanslar ve kaynaklar (TR + EN); mağaza form cevabı güncellendi.
- **Kurt Yolu:** vuruş, tam vuruş, ıska, hasar ve düğme gerçek kayıt; kopuz/kös müziği oyunun kimliği olarak sentezde kaldı. Lisans satırı güncellendi.
- **Topçular:** top atışı, patlama (gücüne göre perde ve şiddet, altta sentez gümbürtü), tüfek, ok, isabet, düğme gerçek kayıt. Lisans satırı TR + EN; Apple inceleme cevabındaki "bütün sesler kodla üretiliyor" cümlesi düzeltildi.
- **Hisar: Kara Gece:** kılıç, zırh, gürz, ok, top, patlama, Hisar'a vuruş, kule yıkılışı, dev düşüşü, akçe, düğme gerçek kayıt; Hisar'a vuruş/patlama orta, kule yıkılışı/dev düşüşü/ateş yağmuru ağır titreşim. Yardım ekranında **Lisanslar ve kaynaklar yoktu** (HUKUK kuralı), eklendi (TR + EN).
- **Ortak `his.js`:** `His.olay()` artık sarsıntıyla birlikte telefonu da titretir (büyük → ağır, orta → orta, küçük → hafif; Titreşim ayarına uyar). TY, TU, GÖ, LH, TO, DK, KY'ye kopyalandı: Tamga Yolu savaş vuruşu, Tulpar ve Gökalp çarpışmaları, Topçular'da birlik düşüşü artık iPhone'da hissediliyor.
- **Denge:** **gizlilik politikası hiç yoktu** (mağaza için şart; sağlık verisi işleyen uygulama). TR + EN yazıldı (hangi veri, neden; yalnız cihazda; Tam Sürüm satın alması; Verilerimi sil + 30 gün; Hatırlatıcılar), vitrine kondu (`emreanduv.github.io/denge/gizlilik.html`), Ayarlar'a 🔒 Gizlilik bağlantısı. "Verilerimi sil" planlanmış hatırlatıcıları silmiyordu, artık siliyor.
- **Yel Kanadı:** gizlilik politikası (repo + vitrin TR/EN) "oyun içi satın alma yoktur" diyordu, oysa 30 Kasım'dan beri Tam Sürüm var; düzeltildi.

### Kalanlar (önem sırasıyla)

1. **1,99 $ Tam Sürüm** LH, TO, HK, KR, GÖ'de yok; KM3/VR kolunda yok; Yel Kanadı Android'de eklenti yok (G70). Kod KY/MA/YK örneğinden kopyalanır, ama önce mağazada ürün kimliği açılmalı (Emre'nin kapısı).
2. **Gerçek ses** TU, LH, KR, GÖ, DK, YK'de ⏳ (G120). Kitaplık ve çekirdek hazır; her oyunda olaylara bağlamak birer saatlik iş. Sırada: Demir Kağnı (savaş, top), Legend Heads (top vuruşu, tribün), Gökalp, Tulpar. Kırmızı Yalı için müzik/ortam sesi seçilmeli (gizem, kapı, tahta zaten kitaplıkta).
3. **Game Center / Google Play Games** hiçbir üründe yok; App Store Connect'te Game Center ve Play Console'da Play Games hizmeti Emre açmalı, sonra kod.
4. **Kayıt eşitleme** YY, YK, DE'de yok (G84): önce App ID'de iCloud yeteneği (`legend-heads asc-icloud.yml`).
5. Nutuk Salonu'nda hatırlatıcı var mı bakılmadı (?).
6. Yokuş Yolu ana menüsü dikey ekranda taşıyor (geçen haftadan; iPad dikeyde bakılmalı).

### Emre'ye soru

- Yok.

---

## 29 Kasım 2026 (ilk tarama)

**Yöntem:** 17 ürünün main dalı kodda tarandı (`www/`, Vite ürünlerinde `src/` + `public/`; ios/android/node_modules hariç). 11 HTML ürünü başsız Chromium'da 390×844 ve 844×390'da açıldı: sayfa hatası yok. Yeni repo: `emreanduv/ayaz` (Unity iskeleti, tek commit; oyun değil henüz, taranmadı). Yeni claude.ai yeteneği: grafik/ses/3B/oyun yapımıyla ilgili yetenek yok (video-making, artifact, docs, pptx/xlsx/pdf/docx var).

### Bulgu tablosu (tarama sonrası, bu haftanın düzeltmeleri dahil)

| | MA | KV | KM | TY | TU | KY | LH | TO | HK | KR | GÖ | DK | YY | YK | DE | YR | NS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Açılışta dil sorusu | ✓¹ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Rehber + Nasıl Oynanır | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Uygulama içi puan | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Paylaş / Arkadaşına öner | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Bize yaz | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Verilerimi sil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| 1,99 $ Tam Sürüm (ücretsiz indir, oyun içinde satın al) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ✓ | ⏳² | ✓ | — | — |
| Ses koruyucu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Ekran uyanık | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Kayıt eşitleme (esitle.js) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ✓ |
| Oyunun dünyasından bildirim | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ⏳ | ? | ? |
| WASD + oklar (e.code) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| "Bir Mr. Anduv! yapımıdır." | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Türkçe yazı denetimi | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| araclar/yayin-kontrol.sh | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| iPhone'da çalışan titreşim (G110) | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓¹ | ✓ | ✓ |
| Oyun kolu (G111) | ✓ | ✓¹ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓¹ | ✓ | — | — | — |
| Gerçek ses dosyası / müzik (CC0) | ⏳ | ✓ | ✓ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ✓ | ⏳ | — | — | — |
| Game Center / Play Games | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | — | — | — |

¹ Bu hafta yapıldı. ² Yel Kanadı mağazada doğrudan 1,99 $'a satılacak gibi kurulmuş (README); kural (G70, Emre 30 Kas 2026'da teyit etti): Yaşam Rehberi ve Nutuk Salonu dışında her oyun ve uygulama her mağazada 1,99 $'a satılır, ama satış şekli ücretsiz indirme + ilk bölümden sonra oyun içinde tek seferlik 1,99 $ Tam Sürüm. Repoların public olması fiyatı değiştirmez.

Notlar: "Ses dosyası" sütunu oyunda mp3/ogg/wav olup olmadığına bakar; ⏳ olan oyunlar sesi WebAudio ile kendisi üretiyor (çalışıyor ama "gerçek ses efekti ve müzik" çıtasının altında). Oyun kolu ✓'leri (bu hafta dışındakiler) kodda `getGamepads` bulunduğu içindir, kapsamı ayrıca denenmedi. YR/NS bildirim satırı: ortak çekirdek yok, kendi hatırlatma kodları olabilir, ayrıca bakılacak.

### Bu hafta yapılanlar

- **Ortak `titresim.js` (G110), 15 ürün:** iPhone'da `navigator.vibrate` olmadığı için titreşim iOS'ta hiç çalışmıyordu. Çekirdek `@capacitor/haptics` ile titretir, eski `navigator.vibrate` çağrılarını sarar (MA, LH, TO, KY, KM'deki eski çağrılar kendiliğinden iPhone'da çalışır), bağlı oyun kolunu da titretir. Başarı anına `Titresim.basari()` bağlandı. Paket her ürünün package.json'una eklendi; cihaza bir sonraki derlemeyle gider. Kaynak: `kervan-yolu/www/titresim.js`.
- **Ortak `oyun-kolu.js` (G111), KV + YY + DK:** kol, oyunun bildiği klavye tuşlarına çevrilir; menülerde yön + A, B geri. Kervan Yolu (Steam'e gidiyor) artık kolla tam oynanıyor: RT gaz, LT fren, sol çubuk direksiyon, A iş, B korna, X kamera, Y dörtlü, Start mola. Demir Kağnı'nın yardım ekranı "kolla da oynanır" diyordu ama kodda kol yoktu; düzeldi. Sahte kolla Playwright'ta denendi. Kaynak: `kervan-yolu/www/oyun-kolu.js`.
- **Yel Kanadı:** Ayarlar ekranı yoktu; tuvalde Ayarlar (dil, ses, titreşim, bildirimler, Nasıl Oynanır, ★ Puan ver, Arkadaşına öner, Bize yaz, Verilerimi sil), Nasıl Oynanır + Rehberi baştan göster, puan sorusu (10. ve 30. bölüm sonu, en çok 2 kez), başarı ekranında Paylaş, dil artık saklanıyor, ses koruyucu (JS + iOS + Android), ekran uyanık (web + iOS + Android), `araclar/yayin-kontrol.sh` (iOS iş akışının başında). Gizlilik politikasına "hangi veri, neden" ve "Verilerimi sil (30 gün)" eklendi; vitrine kondu: `emreanduv.github.io/yel-kanadi/gizlilik.html`.
- **Malazgirt Akıncıları:** açılışta dil sorulmuyordu (telefon diline göre kendiliğinden seçiyordu; İngilizce telefonda "MARCH OUT" açılıyordu). İlk açılışta Dil · Language ekranı, Türkçe öne seçili; eski oyuncuya sorulmaz. Yayın kontrolüne eklendi.
- Kervan Yolu'nun 12 denetiminin hepsi değişiklikten sonra yeniden koşturuldu ve geçti (rampa 8 bölgede, kazanım K1–K11 dahil). Bütün değişen ürünlerde yayın kontrolü geçti (yalnız sürüm numarası denetimi derleme anında).

### Kalanlar (önem sırasıyla)

1. **Gerçek ses efektleri ve müzik** (11 oyun ⏳): CC0 kaynaklardan (Kenney, OpenGameArt CC0, Freesound CC0) seçilip `LISANSLAR` dosyasıyla eklenmeli. Bu oturumun ağı yalnız paket kayıtlarına ve GitHub'a açık; ses dosyaları indirilemedi. Önce Steam'e gidecekler (KV ✓ zaten), sonra mağazadakiler.
2. **1,99 $ Tam Sürüm** LH, TO, HK, KR, GÖ, YK'de yok (G70). Kod tarafı KY/MA örneğinden kopyalanabilir ama her mağazada IAP ürünü açılması gerekiyor (Emre'nin kapısı); kod ondan sonra.
3. **Game Center / Google Play Games** hiçbir üründe yok. Kod eklentisi hazırlanabilir; App Store Connect'te Game Center ve Play Console'da Play Games hizmeti Emre açmalı.
4. **Kayıt eşitleme** DK, YY, YK, DE'de yok (G84): `esitle_kur.py` hazır, ama App ID'de iCloud yeteneği açılmadan kurulursa iOS dışa aktarımı durur; önce `legend-heads asc-icloud.yml` (Emre).
5. Denge'de oyunun dünyasından bildirim (uygulama karşılığı: işe yarar hatırlatma) yok.
6. TU, GÖ, HK, KR, TY'de vuruş/çarpışma anlarına `Titresim.orta()` / `agir()` eklenmesi (şimdilik yalnız başarı anı titriyor). CBM champion-4 dalına `titresim.js`.
7. Yokuş Yolu ana menüsü dikey ekranda taşıyor (ana düğme ekran dışında); telefonda yalnız yatay açıldığı için şimdilik görünmüyor, iPad dikeyde bakılmalı.

### Emre'ye soru

- Yok.
