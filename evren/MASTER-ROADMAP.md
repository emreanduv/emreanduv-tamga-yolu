# Mr. Anduv! Studio — Ana Yol Haritası

**Durum:** Aktif kapsam revizyonu · 13 Aralık 2026  
**Merkez depo:** `emreanduv/emreanduv-tamga-yolu`  
**Amaç:** GitHub'daki oyun, uygulama, araştırma ve platform projelerini ortak marka, kalite, hukuk ve geliştirme düzeni altında yönetmek.

Bu belge bir planlama kaynağıdır; bir iş tamamlanmadan `✓` işareti verilmez. Kodun çalıştırılmadığı, cihazda denenmediği veya mağaza tarafı doğrulanmadığı sürece bu durum açıkça belirtilir.

## 1. Yönetim ilkeleri

1. **Önce envanter, sonra müdahale.** Her depo, varsayılan dalı, aktif geliştirme dalları, teknoloji yığını, çalıştırma/build komutları, testleri, yayın kanalları ve lisansı ile tanımlanır.
2. **Tek marka, doğru ürün kimliği.** Mr. Anduv! ortak yapımcı imzasıdır; her ürün kendi adı, görsel dili ve kullanıcı vaadini korur.
3. **Tek evren zorlaması yok.** Tarihî/kültürel anlatı oyunları ortak anlatı evrenine bağlanır. Günlük araçlar, finans uygulamaları, araştırma araçları ve bağımsız tür oyunları Mr. Anduv! ürün ailesinde yer alabilir; anlatı evrenine ancak anlamlıysa bağlanır.
4. **Yerli ve millî yaklaşım = özgünlük ve kaynak doğruluğu.** Türkçe ve Türk kültürü merkezde tutulur; tarihî olgu, rivayet, efsane ve kurgu birbirinden ayrılır. Başka halklar küçümsenmez. Uluslararası oyuncunun da anlayabileceği anlatım ve İngilizce yerelleştirme hedeflenir.
5. **Kaynak ve lisans önce gelir.** Yeni görsel, model, ses, font, harita veya kod üretmeden önce `KAYNAKLAR.md` taranır. Her varlığın lisansı, atıf ve dağıtım koşulu kaydedilir.
6. **Güvenli varsayılan.** Anahtarlar, parolalar, sertifikalar, imzalama dosyaları ve kişisel veriler Git'e girmez. Public depolarda gizli bilgi şüphesi varsa içerik paylaşılmadan güvenli denetim yapılır; sızmış olabilecek anahtarlar yenilenir.
7. **Main korunur.** Değişiklikler ayrı dalda yapılır; test ve inceleme sonrası PR açılır. Yayın, mağaza gönderimi, ücret, hesap yetkisi ve geri döndürülemez işlemler Emre'nin onayında kalır.
8. **Ölçmeden optimizasyon yok.** Performans hedefleri gerçek cihaz, çözünürlük ve ölçüm sonuçlarıyla belirlenir.
9. **Tamamlandı kanıt ister.** Kod değişikliği tek başına tamamlanma değildir; uygun test, cihaz kontrolü, dokümantasyon ve gerekiyorsa mağaza kontrolü gerekir.

## 2. Ürün portföyü

Ayrıntılı depo ve ürün eşleştirmesi `PROJE-ENVANTERI.md` dosyasındadır. İlk sınıflandırma:

- **Tarihî/kültürel anlatı hattı:** Tamga Yolu, Kurt Yolu, Tulpar, Malazgirt Akıncıları, Topçular, Kırmızı Yalı, Hisar: Kara Gece, Gökalp, Demir Kağnı, Nutuk Salonu.
- **Modern oyun ve simülasyon hattı:** Kervan Yolu, Yokuş Yolu, Kaptan Mecit, Champion Battle Manager, Legend Heads, ChampionChess, Ayaz ve Ayaz Noir/Unreal.
- **Uygulama ve bilgi ürünleri:** Yaşam Rehberi, Denge, Dönen Sofra, Vitrinler, Türkiye Yüzyılı, Uç Yurdu, Kervansaray.
- **Araştırma ve üretim araçları:** Universal Research Platform, Mr. Anduv! Studio ve web varlığı.
- **İş uygulamaları:** Muhasebe, Tahsilat Takip Sistemi, Tahsilat Takibi.
- **Deneysel/karar bekleyen:** Game-1, Deneme ve henüz ürün ilişkisi netleştirilmemiş depolar.

Bu gruplar nihai kanon veya ürün kararı değildir; her deponun kodu ve sahibi olan ürünle ilişkisi doğrulandıkça güncellenecektir.

## 3. Yol haritası

### Aşama 0 — Aktif ürünlerin derleme, yayın ve güvenlik denetimi (P0)

- [ ] P0-01 — 35 deponun tamamında varsayılan dal, görünür dallar, son commit, açık PR/issue, lisans ve arşiv durumunu kaydet.
- [ ] P0-02 — Public depolarda gizli bilgi riski taraması yap: `.env`, token, API key, imzalama materyali, kişisel veri. Değerleri rapora kopyalama. Şüpheli bir sızıntıda ilgili anahtarı yenileme ve Git geçmişi temizliği için Emre'ye güvenli işlem planı sun.
- [ ] P0-03 — Her ürünün gerçek sürüm kaynağını belirle; uygulama sürümü, paket sürümü, mağaza sürümü ve CI varsayılanlarını birbirinden ayır.
- [ ] P0-04 — Release iş akışlarında sürüm düşürme koruması, imzalama, gizli değişken kullanımı ve yayın kapılarını denetle.
- [ ] P0-05 — Her deponun build/test komutlarını doğrula; çalıştırılmayan testleri başarılı gibi göstermeden raporla.

### Aşama 1 — Ortak kurallar ve tasarım sistemi (P1)

- [ ] P1-01 — `EVREN.md`, `HUKUK.md`, `GELISIM.md`, `PAZARLAMA.md`, `KAYNAKLAR.md` ve bu yol haritası arasındaki yetki sınırlarını netleştir.
- [ ] P1-02 — Anlatı evreni kanonu ile Mr. Anduv! ürün ailesini ayrı kavramlar olarak tanımla.
- [ ] P1-03 — Ortak ürün kimliği, logo/imza, renk, tipografi, ikon, erişilebilirlik ve yerelleştirme token'larını tek kaynakta tanımla.
- [ ] P1-04 — Ortak özellik matrisi çıkar: dil, rehber, ayarlar, gizlilik, veri silme, kayıt, ses, titreşim, paylaşım, puanlama, destek, erişilebilirlik, Tam Sürüm ve çevrimdışı davranış.
- [ ] P1-05 — Lisans/atıf envanterini her ürünün dağıtılan varlıklarıyla eşleştir.

### Aşama 2 — Kalite ve yayın güvenilirliği (P1)

- [ ] P1-06 — PR kontrolü: statik analiz, derleme, birim testleri, lisans/secret taraması ve temel smoke testleri.
- [ ] P1-07 — Oyunlar için ortak test matrisi: mobil dikey/yatay, tablet, masaüstü, kontrolcü/dokunmatik, kayıt, ses, ağ kesintisi ve düşük donanım.
- [ ] P1-08 — Uygulamalar için ortak test matrisi: veri kaybı, yedekleme/eşitleme, gizlilik, erişilebilirlik, çevrimdışı kullanım ve hata kurtarma.
- [ ] P1-09 — Sürümleme ve yayın notlarını tek bir güvenilir kaynağa bağla; platformlar arası tutarlılık kontrolü ekle.
- [ ] P1-10 — Kritik hatalar, performans ve mağaza inceleme sonuçları için sürüm bazlı kalite raporu oluştur.

### Aşama 3 — Ürün bazlı geliştirme (P1/P2)

- [ ] P2-01 — Her ürün için ürün tanımı, hedef kullanıcı, ana oynanış/kullanım döngüsü, platformlar ve gelir modelini doğrula.
- [ ] P2-02 — Ürün başına en yüksek değerli 3–5 işi belirle; kapsam şişmesini engelle.
- [ ] P2-03 — Ortak özellikleri uygun ürünlere taşı; ürüne uymayan özellikleri zorla ekleme.
- [ ] P2-04 — Eski prototipler, çatallanmış dallar ve yinelenen depolar için birleştirme/arşivleme önerisi hazırla.
- [ ] P2-05 — Ürünleri teknik borç, kullanıcı değeri, yayın yakınlığı ve bakım maliyetine göre sırala.

### Aşama 4 — Büyüme ve sürdürülebilir üretim (P2)

- [ ] P2-06 — Ürünler arası vitrin ve çapraz tanıtımı ortak, ölçülebilir sistem hâline getir.
- [ ] P2-07 — Türkçe ve İngilizce mağaza metni, ASO, ekran görüntüsü ve tanıtım varlıklarını ürün bazında iyileştir.
- [ ] P2-08 — Kullanıcı geri bildirimi, çökme raporu, analitik ve destek akışını standartlaştır.
- [ ] P2-09 — Uygun projeler için web demo, Steam, mobil ve VR dağıtım stratejilerini ayrı ayrı değerlendir.
- [ ] P2-10 — Aylık portföy değerlendirmesi: aktif, bakım, beklemede, arşiv ve yeni yatırım kararı.

## 4. Öncelik tanımları

- **P0:** Güvenlik, veri kaybı, yayın/mağaza engeli, sürüm geri alma, lisans ihlali veya kritik çalışmama riski.
- **P1:** Birden çok ürünü etkileyen kalite, ortak altyapı, test, tasarım veya bakım konusu.
- **P2:** Ürün özelliği, içerik, pazarlama, optimizasyon ve büyüme işi.
- **P3:** Görsel/işlevsel cilalama; kullanıcı değerine göre sıraya alınır.

## 5. İş akışı ve tamamlanma ölçütü

Her görev şu alanları taşımalıdır: kimlik, depo, dosya/alan, sorun, beklenen sonuç, öncelik, bağımlılık, test yöntemi, durum ve kanıt.

Durumlar:
- `⏳` sırada
- `🔄` üzerinde çalışılıyor
- `🧪` test bekliyor
- `✓` doğrulandı
- `⛔` dış bağımlılık/Emre onayı bekliyor
- `—` bu ürüne uygulanmaz

Bir iş ancak kod/varlık değişikliği incelendiğinde, ilgili testler geçtiğinde, destekleyici doküman güncellendiğinde ve gerekiyorsa cihaz/mağaza kontrolü yapıldığında tamamlanır.

## 6. İlk uygulama sırası

1. P0-01 ve P0-02: depo envanteri ve güvenlik.
2. P0-03 ve P0-04: sürüm/yayın zinciri.
3. P0-05: test ve build doğrulaması.
4. P1-01 ve P1-02: evren/ürün sınırları ve belge düzeni.
5. P1-04 ve P1-06: ortak özellik matrisi ve otomatik kalite kapısı.
6. En yüksek riskli ve yayına en yakın ürünlerin ürün bazlı işleri.

**Kapsam notu:** Bu ilk sürüm, GitHub'da görünen 35 depoya göre hazırlanmış portföy planıdır. Depoların tüm kodları henüz çalıştırılarak doğrulanmış değildir. Ürün durumları envanter ve test aşamalarında kanıtla güncellenecektir.


## 7. İlk güvenlik taraması — 13 Aralık 2026

İlk dosya ağacı kontrolünde `Game-1`, `Tahsilat-Takip-Sistemi`, `Tahsilat-Takibi`, `Muhasebe` ve `ChampionChess` depolarında varsayılan dalda izlenen `.env` dosyaları bulundu. Dosyalarda `VITE_SUPABASE_ANON_KEY` ve `VITE_SUPABASE_URL` değişkenleri görüldü; değerler bu belgeye veya issue'ya aktarılmadı.

Bu değişken adları tek başına gizli service-role anahtarı sızıntısı kanıtı değildir. Ancak Supabase RLS ve tablo policy'leri kontrol edilmeden uygulama verisinin güvenli olduğu söylenemez. Takip kaydı: [Issue #2 — .env ve Supabase RLS denetimi](https://github.com/emreanduv/emreanduv-tamga-yolu/issues/2).

**Durum:** ⏳ Açık. Diğer depoların tamamında gizli bilgi taraması henüz bitmedi. `.gitignore` eklemek mevcut Git tarafından izlenen dosyaları geçmişten kaldırmaz; geçmiş temizliği veya anahtar yenileme ancak gerçek gizli bilgi doğrulanırsa yapılır.

## 8. Bağlayıcı kapsam revizyonu — 13 Aralık 2026

Sahibinin talimatıyla Game-1, Muhasebe, Tahsilat-Takibi, Tahsilat-Takip-Sistemi ve ChampionChess eski Bolt.new projeleri olarak aktif kapsam dışındadır. Önceki bölümlerdeki bu projelere ilişkin görevler geçersizdir; Supabase çalışması durdurulmuştur. Depolar silinmez, mevcut taslak PR'lar birleştirilmez. 35/35 .env dosya adı ön taraması tamamlanmıştır; kapsamlı güvenlik denetimi değildir. Kalan 30 depo için öncelik derleme ve yayın zinciridir. İlk pilot: Kervan Yolu. Kaptan Mecit içindeki Champion Battle Manager kapsamda kalır.
