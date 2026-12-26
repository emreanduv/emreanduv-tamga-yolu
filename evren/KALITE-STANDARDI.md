# Mr. Anduv! Studio — Üretim ve cila standardı

Aktif oyunlarda ürün kimliği korunur. Gerçekçilik türün gerektirdiği ölçüde uygulanır; stilize oyunlara fotogerçekçilik zorlanmaz.

| Alan | Kabul ölçütü |
|---|---|
| Materyal | Uygun PBR kanalları, doğru ölçek, tekrar ve dikiş kontrolü |
| Işık | Gündüz/gece referansı, gölge titreşimi ve aşırı pozlama kontrolü |
| Ses | Ortam, hareket ve olay katmanları; mesafe, yüzey ve ses seviyesi kontrolü |
| Fizik | Ölçek, kütle, hız ve temas davranışlarının tür referansıyla karşılaştırılması |
| Animasyon | Ayak kayması, geçiş, clipping ve kamera hareketi kontrolü |
| Efekt | Olayla uyumlu parçacık, sis, toz; mobil kalite kademeleri |
| UI | Güvenli alan, okunabilirlik, dokunma hedefleri, Türkçe/İngilizce taşma kontrolü |
| Performans | Cihaz ve çözünürlük bazında kare süresi ölçümü; kalite kademeleri |
| Lisans | Her üçüncü taraf varlığın kaynak ve dağıtım izni |

## Pilotlar
- Kervan Yolu: araç ağırlığı, süspansiyon, yol yüzeyi, motor ve çevre sesi, atmosfer.
- Ayaz: noir ışık, kamera, animasyon, mekânsal ses.
- Tamga Yolu: tarihsel referans, çevre, malzeme ve kültürel doğruluk.

## Teslim kanıtı
Her cila PR'ında önce/sonra görüntüsü veya video, değişen dosyalar, test senaryosu, ölçülen performans ve lisans notu bulunmalı. Ölçülmeyen sonuç doğrulanmış sayılmaz. Mobil/web ve Unreal sürümleri ayrı değerlendirilir. Bu belge standarttır; henüz görsel veya ses varlığı değiştirilmemiştir.

## Portföy genelinde zorunlu kalite programı (13 Aralık 2026)

Kapsam: MASTER-ROADMAP.md bölüm 8 uyarınca 30 depo aday kapsamındadır; beş eski Bolt/Supabase deposu hariçtir. Kaptan Mecit içindeki Champion Battle Manager dahildir. Altyapı depolarına oyun kriterleri zorlanmaz; her ürün ve platform ayrı değerlendirilir.

Her ürün için sırasıyla: (1) mevcut kod, varlık ve lisans envanteri; (2) çalışan sürüm ve cihaz bazlı başlangıç ölçümü; (3) türüne uygun görsel, ses, fizik, animasyon, arayüz ve erişilebilirlik açıkları; (4) öncelikli gerçek kod/varlık düzeltmeleri; (5) regresyon, performans ve cihaz testi; (6) önce/sonra kanıtı ve beta dağıtımı. Uygulamalarda veri doğruluğu, hata/boş/yükleniyor durumları, çevrimdışı davranış, erişilebilirlik ve gizlilik de denetlenir. Ortak kaynak ve lisans kuralları KAYNAKLAR.md'dedir.

Her ürünün durumu: taranmadı / analiz edildi / kodlandı / test edildi / beta doğrulandı. Belge veya commit tek başına tamamlanma değildir. Ana dal ve mağaza yayınları korunur; ayrı dal ve PR kullanılır. TestFlight beta için mevcut sürüm ve derleme numarası, imza ve dağıtım yetkisi doğrulanır; üretim yayın kontrolü atlanmaz. Harici hizmetler yalnız yetkili erişim ve uygun lisansla kullanılır.
