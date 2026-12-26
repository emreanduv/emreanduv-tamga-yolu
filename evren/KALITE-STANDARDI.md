# Mr. Anduv! — Üretim ve cila standardı

**Güncelleme:** 26 Aralık 2026 (ilk taslak 13 Aralık, PR #1). Bu belge kabul ölçütüdür; yapılan işlerin durumu burada değil, `GELISIM.md` (Gelişim Defteri), `KALITE-TARAMA.md` (haftalık tarama) ve `AYAR-ESLIGI.md` (ayar eşliği) defterlerinde tutulur. Zorunlu kuralların kaynağı kök `CLAUDE.md`'dir; çelişkide o geçerlidir.

Ürün kimliği korunur. Gerçekçilik türün gerektirdiği ölçüde uygulanır; stilize oyunlara fotogerçekçilik zorlanmaz.

| Alan | Kabul ölçütü |
|---|---|
| Materyal | Uygun PBR kanalları, doğru ölçek, tekrar ve dikiş kontrolü |
| Işık | Gündüz/gece referansı, gölge titreşimi ve aşırı pozlama kontrolü |
| Ses | Ortam, hareket ve olay katmanları; Ayarlar'da Müzik / Ses efektleri / Konuşmalar ayrı kapanır; bildirim, arama ve kilitten dönünce ses geri gelir (ses koruyucu) |
| Fizik | Ölçek, kütle, hız ve temas davranışlarının tür referansıyla karşılaştırılması |
| Animasyon | Ayak kayması, geçiş, clipping ve kamera hareketi kontrolü |
| Efekt | Olayla uyumlu parçacık, sis, toz; Ayarlar › Grafik kademeleri (Otomatik / Düşük / Orta / Yüksek) |
| Arayüz | Güvenli alan, okunabilirlik, dokunma hedefleri, Yazı boyutu ayarı, Türkçe/İngilizce taşma, Tema (Sistem / Aydınlık / Koyu); ayar satırları `AYAR-ESLIGI.md`'deki sırayla |
| Performans | Cihaz ve çözünürlük başına kare süresi ölçümü; düşük donanımda kalite kademesi |
| Lisans | Her üçüncü taraf varlığın kaynağı ve dağıtım izni; Yardım › "Lisanslar ve kaynaklar"da yazılı (`KAYNAKLAR.md`, `HUKUK.md`) |

## Pilotlar
- Kervan Yolu: araç ağırlığı, süspansiyon, yol yüzeyi, motor ve çevre sesi, atmosfer.
- Ayaz: noir ışık, kamera, animasyon, mekânsal ses.
- Tamga Yolu: tarihsel referans, çevre, malzeme ve kültürel doğruluk.

## Teslim kanıtı
Her cila PR'ında: önce/sonra görüntüsü ya da video, değişen dosyalar, çalıştırılan test ve sonucu, ölçülen performans, lisans notu. Çalıştırılmayan test "yapılmadı" diye yazılır; ölçülmeyen sonuç doğrulanmış sayılmaz. Mobil/web ile Unreal/Unity sürümleri ayrı değerlendirilir.

## Ürün başına sıra
1. Mevcut kod, varlık ve lisans envanteri.
2. Çalışan sürümde başlangıç ölçümü (telefon ölçüsü 390×844 ve 844×390 dahil).
3. Türüne uygun görsel, ses, fizik, animasyon, arayüz ve erişilebilirlik açıkları.
4. Öncelikli kod/varlık düzeltmeleri, ayrı `claude/` dalında ve PR ile.
5. Regresyon, performans ve tarayıcı/cihaz testi; PR'a denetim raporu.
6. `main`'den derleme, TestFlight / kapalı testte cihazda gözle doğrulama, sonra mağaza.

Uygulamalarda ayrıca veri doğruluğu, hata / boş / yükleniyor durumları, çevrimdışı davranış, erişilebilirlik ve gizlilik denetlenir.

Durumlar: taranmadı / analiz edildi / kodlandı / test edildi / beta doğrulandı. Belge ya da commit tek başına tamamlanma değildir. Mağaza derlemesi yalnız `main`'den alınır; mağazaya gönderim, ücretli işlem ve hesap yetkisi Emre'nin onayındadır.
