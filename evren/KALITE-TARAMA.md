# Mr. Anduv! Haftalık Kalite Taraması

Her pazar akşamı bütün oyun ve uygulamalar taranır: CLAUDE.md'deki zorunlu standartlar ve kalite eksikleri kodda aranır, en çok değer katacak 3-5 iş yapılır, kalanlar buraya yazılır. Gelişim Defteri (`GELISIM.md`) satır ve ürün durumlarını tutar; bu dosya haftanın fotoğrafıdır.

**Fiyat kuralı (Emre, 30 Kasım 2026):** Yaşam Rehberi ve Nutuk Salonu dışındaki bütün oyun ve uygulamalar her mağazada 1,99 $'a satılır: ücretsiz indirme, ilk bölüm oynanır, devamı oyun içinde tek seferlik 1,99 $ Tam Sürüm. Yaşam Rehberi ve Nutuk Salonu tamamen ücretsiz. Repoların public olması fiyatı değiştirmez. Raporda "fiyat 0" denmez; bu sözlerle yazılır.

İşaretler: `✓` var · `⏳` eksik (bu ürüne uyar) · `—` uymaz · `?` bakılmadı / emin değilim

Kısaltmalar: MA Malazgirt Akıncıları · KV Kervan Yolu · KM Kaptan Mecit (+ CBM champion-4 dalı) · TY Tamga Yolu · TU Tulpar · KY Kurt Yolu · LH Legend Heads · TO Topçular · HK Hisar Kara Gece · KR Kırmızı Yalı · GÖ Gökalp · DK Demir Kağnı · YY Yokuş Yolu · YK Yel Kanadı · DE Denge · YR Yaşam Rehberi · NS Nutuk Salonu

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
